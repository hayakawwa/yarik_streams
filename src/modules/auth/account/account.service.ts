import {
	ConflictException,
	Injectable,
	UnauthorizedException
} from '@nestjs/common'
import { PrismaService } from '@/src/core/prisma/prisma.service'
import { CreateUserInput } from '@/src/modules/auth/account/inputs/create-user.input'
import { hash, verify } from 'argon2'
import { VerificationService } from '@/src/modules/auth/verification/verification.service'
import { ChangeEmailInput } from '@/src/modules/auth/account/inputs/change-email.input'
import { User } from '@prisma/generated'
import { ChangePasswordInput } from '@/src/modules/auth/account/inputs/change-password.input'

@Injectable()
export class AccountService {
	public constructor(
		private readonly prismaService: PrismaService,
		private readonly verificationService: VerificationService
	) {}

	public async me(id: string) {
		return this.prismaService.user.findUnique({
			where: { id },
			include: { socialLinks: true }
		})
	}

	public async create(input: CreateUserInput) {
		const { name, password, email } = input

		const isUsernameExist = await this.prismaService.user.findUnique({
			where: { name }
		})

		if (isUsernameExist) {
			throw new ConflictException('Username already exists')
		}

		const isEmailExist = await this.prismaService.user.findUnique({
			where: { email }
		})

		if (isEmailExist) {
			throw new ConflictException('Email already exists')
		}

		const user = await this.prismaService.user.create({
			data: {
				name,
				email,
				password: await hash(password),
				displayName: name
			}
		})

		await this.verificationService.sendVerificationToken(user)

		return user
	}

	public async changeEmail(user: User, input: ChangeEmailInput) {
		const { email } = input

		await this.prismaService.user.update({
			where: {
				id: user.id
			},
			data: {
				email
			}
		})

		return true
	}

	public async changePassword(user: User, input: ChangePasswordInput) {
		const { oldPassword, newPassword } = input

		const isValidPassword = await verify(user.password, oldPassword)

		if (!isValidPassword) {
			throw new UnauthorizedException('Неверный старый пароль')
		}

		await this.prismaService.user.update({
			where: {
				id: user.id
			},
			data: {
				password: await hash(newPassword)
			}
		})

		return true
	}
}
