import 'express-session'
import { SessionMetadata } from '@/src/shared/types/session-metadata.types'

declare module 'express-session' {
	interface SessionData {
		metadata?: SessionMetadata
		userId?: string
		createdAt?: Date | string
		id?: string
	}
}
