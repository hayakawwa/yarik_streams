import {
	BadRequestException,
	Injectable,
	NotAcceptableException,
	NotFoundException
} from '@nestjs/common'
import { PrismaService } from '@/src/core/prisma/prisma.service'
import { Request } from 'express'
import { ResetPasswordInput } from '@/src/modules/auth/password-recovery/inputs/reset-password.input'
import { generateToken } from '@/src/shared/utils/generate-token.util'
import { TokenType } from '@prisma/generated'
import { MailService } from '@/src/modules/libs/mail/mail.service'
import { metadata } from 'reflect-metadata/no-conflict'
import { getSessionMetadata } from '@/src/shared/utils/session-metadata'
import { NewPasswordInput } from '@/src/modules/auth/password-recovery/inputs/new-password.input'
import { hash } from 'argon2'

@Injectable()
export class PasswordRecoveryService {
	public constructor(
		private readonly prismaService: PrismaService,
		private readonly mailerService: MailService
	) {}

	public async resetPassword(
		req: Request,
		input: ResetPasswordInput,
		userAgent: string
	) {
		const { email } = input

		const user = await this.prismaService.user.findUnique({
			where: {
				email
			}
		})

		if (!user) {
			throw new NotAcceptableException('Пользователь не найден')
		}

		const resetToken = await generateToken(
			this.prismaService,
			user,
			TokenType.PASSWORD_RESET,
			true
		)

		const metadata = getSessionMetadata(req, userAgent)

		await this.mailerService.sendPasswordResetToken(
			email,
			resetToken.token,
			metadata
		)

		return true
	}

	public async newPassword(input: NewPasswordInput) {
		const { password, token } = input

		const existingToken = await this.prismaService.token.findUnique({
			where: { token, type: TokenType.PASSWORD_RESET }
		})

		if (!existingToken) {
			throw new NotFoundException('Токен не найден')
		}

		const hasExpired = new Date(existingToken.expiresIn) < new Date()

		if (hasExpired) {
			throw new BadRequestException('Токен истек')
		}

		await this.prismaService.user.update({
			where: {
				id: String(existingToken.userId)
			},
			data: {
				password: await hash(password)
			}
		})

		await this.prismaService.token.delete({
			where: {
				id: existingToken.id,
				type: TokenType.PASSWORD_RESET
			}
		})

		return true
	}
}
