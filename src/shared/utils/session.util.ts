import { Request } from 'express'
import { User } from '@prisma/generated'
import { SessionMetadata } from '@/src/shared/types/session-metadata.types'
import { InternalServerErrorException } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'

export function saveSession(
	req: Request,
	user: User,
	metadata: SessionMetadata
) {
	return new Promise((resolve, reject) => {
		req.session.createdAt = new Date()
		req.session.userId = user.id
		req.session.metadata = metadata

		req.session.save((err: Error) => {
			if (err) {
				return reject(new InternalServerErrorException(err.message))
			}

			resolve(user)
		})
	})
}

export function destroySession(req: Request, configService: ConfigService) {
	return new Promise((resolve, reject) => {
		req.session.destroy((err: Error) => {
			if (err) {
				return reject(new InternalServerErrorException(err.message))
			}
			req.res?.clearCookie(configService.getOrThrow<string>('SESSION_NAME'))
			resolve(true)
		})
	})
}
