import { Field, ID, ObjectType } from '@nestjs/graphql'
import {
	DeviceInfo,
	LocationInfo,
	SessionMetadata
} from '@/src/shared/types/session-metadata.types'

@ObjectType()
export class LocationModel implements LocationInfo {
	@Field(() => Number)
	latitude: number

	@Field(() => Number)
	longitude: number

	@Field(() => String)
	country: string

	@Field(() => String)
	city: string
}

@ObjectType()
export class DeviceModel implements DeviceInfo {
	@Field(() => String)
	browser: string

	@Field(() => String)
	os: string

	@Field(() => String)
	type: string
}

@ObjectType()
export class SessionMetadataModel implements SessionMetadata {
	@Field(() => DeviceModel)
	device: DeviceModel

	@Field(() => String)
	ip: string

	@Field(() => LocationModel)
	location: LocationModel
}

@ObjectType()
export class SessionModel {
	@Field(() => ID)
	id: string

	@Field(() => String)
	userId: string

	@Field(() => String)
	createdAt: Date

	@Field(() => SessionMetadataModel)
	metadata: SessionMetadataModel
}
