import { Field, InputType } from '@nestjs/graphql'
import { IsNotEmpty, IsString, MinLength } from 'class-validator'

@InputType()
export class ChangePasswordInput {
	@Field()
	@IsString()
	@IsNotEmpty()
	@MinLength(6)
	public oldPassword: string

	@Field()
	@IsString()
	@IsNotEmpty()
	@MinLength(6)
	public newPassword: string
}
