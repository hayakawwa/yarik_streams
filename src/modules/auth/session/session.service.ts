import {
	BadRequestException,
	ConflictException,
	Injectable,
	NotFoundException,
	UnauthorizedException
} from '@nestjs/common'
import { PrismaService } from '@/src/core/prisma/prisma.service'
import { verify } from 'argon2'
import { Request } from 'express'
import { ConfigService } from '@nestjs/config'
import { getSessionMetadata } from '@/src/shared/utils/session-metadata'
import { RedisService } from '@/src/core/redis/redis.service'
import { SessionData } from 'express-session'
import { LoginInput } from '@/src/modules/auth/session/inputs/login.input'
import { destroySession, saveSession } from '@/src/shared/utils/session.util'
import { VerificationService } from '@/src/modules/auth/verification/verification.service'
import { TOTP } from 'otpauth'

@Injectable()
export class SessionService {
	public constructor(
		private readonly prismaService: PrismaService,
		private readonly redisService: RedisService,
		private readonly configService: ConfigService,
		private readonly verificationService: VerificationService
	) {}

	public async findByUser(req: Request) {
		const userId = req.session.userId

		if (!userId) {
			throw new NotFoundException('Пользователь не обнаружен')
		}

		const keys = await this.redisService.keys('*')

		const userSessions: SessionData[] = []

		for (const key of keys) {
			const sessionData = await this.redisService.get(key)

			if (sessionData) {
				const session = JSON.parse(sessionData) as SessionData

				console.log(session)
				if (session.userId === userId) {
					userSessions.push({ ...session, id: key.split(':')[1] })
				}
			}
		}

		userSessions.sort((a, b) => Number(b.createdAt) - Number(a.createdAt))

		return userSessions.filter(session => session.id !== req.session.id)
	}

	public async findCurrent(req: Request) {
		const sessionId = req.session.id

		const sessionData = await this.redisService.get(
			`${this.configService.get<string>('SESSION_FOLDER')}${sessionId}`
		)

		if (!sessionData) {
			throw new NotFoundException('Сессия отсутсвует')
		}

		const session = JSON.parse(sessionData) as SessionData

		return { ...session, id: sessionId }
	}

	public clearSession(req: Request) {
		req.res?.clearCookie(this.configService.getOrThrow<string>('SESSION_NAME'))

		return true
	}

	public async remove(req: Request, sessionId: string) {
		if (req.session.id === sessionId) {
			throw new ConflictException('Текущую сессию удалить нельзя')
		}

		await this.redisService.del(
			`${this.configService.get<string>('SESSION_FOLDER')}:${sessionId}`
		)

		return true
	}

	public async login(req: Request, input: LoginInput, userAgent: string) {
		const { login, password, pin } = input

		const user = await this.prismaService.user.findFirst({
			where: {
				OR: [{ name: { equals: login } }, { email: { equals: login } }]
			}
		})

		if (!user) {
			throw new NotFoundException('Пользователь не найден')
		}

		const isValidPassword = await verify(user.password, password)

		if (!isValidPassword) {
			throw new UnauthorizedException('Неверный пароль')
		}

		if (!user.isEmailVerified) {
			await this.verificationService.sendVerificationToken(user)

			throw new BadRequestException(
				'Аккаунт не верифицирован. Проверьте свою почту для подтверждения'
			)
		}

		if (user.isTotpEnabled) {
			if (!pin) {
				return {
					message: 'Необходимо ввести код для завершения авторизации'
				}
			}

			const totp = new TOTP({
				issuer: 'rlabzin',
				label: `${user.email}`,
				algorithm: 'SHA1',
				digits: 6,
				secret: String(user.totpSecret)
			})

			const delta = totp.validate({ token: pin })

			if (delta === null) {
				throw new BadRequestException('Неверный код')
			}
		}

		const metadata = getSessionMetadata(req, userAgent)

		const currentUser = await saveSession(req, user, metadata)

		return { user: currentUser }
	}

	public async logout(req: Request) {
		return destroySession(req, this.configService)
	}
}
