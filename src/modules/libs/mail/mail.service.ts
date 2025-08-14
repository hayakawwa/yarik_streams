import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { MailerService } from '@nestjs-modules/mailer'
import { render } from '@react-email/components'
import { VerificationTemplate } from '@/src/modules/libs/mail/templates/verification.template'
import { PasswordRecoveryTemplate } from '@/src/modules/libs/mail/templates/password-recovery.template'
import { SessionMetadata } from '@/src/shared/types/session-metadata.types'
import { DeactivateTemplate } from '@/src/modules/libs/mail/templates/deactivate.template'
import { DeletionTemplate } from '@/src/modules/libs/mail/templates/deletion.template'

@Injectable()
export class MailService {
	public constructor(
		private readonly mailerService: MailerService,
		private readonly configService: ConfigService
	) {}

	public async sendVerificationToken(
		email: string,
		token: string
	): Promise<ReturnType<typeof this.sendMail>> {
		const domain = this.configService.getOrThrow<string>('ALLOWED_ORIGIN')
		const html = await render(VerificationTemplate({ domain, token }))
		const subject = 'Верификация аккаунта'

		return this.sendMail(email, subject, html)
	}

	public async sendPasswordResetToken(
		email: string,
		token: string,
		metadata: SessionMetadata
	): Promise<ReturnType<typeof this.sendMail>> {
		const domain = this.configService.getOrThrow<string>('ALLOWED_ORIGIN')
		const html = await render(
			PasswordRecoveryTemplate({ domain, token, metadata })
		)
		const subject = 'Сброс пароля'

		return this.sendMail(email, subject, html)
	}

	public async sendDeactivateToken(
		email: string,
		metadata: SessionMetadata,
		token: string
	): Promise<ReturnType<typeof this.sendMail>> {
		const html = await render(DeactivateTemplate({ metadata, token }))
		const subject = 'Деактивация аккаунта'

		return this.sendMail(email, subject, html)
	}

	public async sendAccountDeletion(
		email: string
	): Promise<ReturnType<typeof this.sendMail>> {
		const domain = this.configService.getOrThrow<string>('ALLOWED_ORIGIN')

		const html = await render(DeletionTemplate({ domain }))

		const subject = 'Аккаунт удален'

		return this.sendMail(email, subject, html)
	}

	private sendMail(email: string, subject: string, html: string) {
		return this.mailerService.sendMail({
			to: email,
			subject,
			html
		})
	}
}
