import { Args, Mutation, Query, Resolver } from '@nestjs/graphql'
import { AccountService } from './account.service'
import { UserModel } from './models/user.model'
import { CreateUserInput } from '@/src/modules/auth/account/inputs/create-user.input'
import { Authorized } from '@/src/shared/decorators/authorized.decorator'
import { Authorization } from '@/src/shared/decorators/auth.decorator'
import { User } from '@prisma/generated'
import { ChangeEmailInput } from '@/src/modules/auth/account/inputs/change-email.input'
import { ChangePasswordInput } from '@/src/modules/auth/account/inputs/change-password.input'

@Resolver()
export class AccountResolver {
	constructor(private readonly accountService: AccountService) {}

	@Authorization()
	@Query(() => UserModel, { name: 'findProfile' })
	public async me(@Authorized('id') id: string) {
		return this.accountService.me(id)
	}

	@Mutation(() => UserModel, { name: 'createUser' })
	public async create(@Args('data') input: CreateUserInput) {
		return this.accountService.create(input)
	}

	@Authorization()
	@Mutation(() => Boolean, { name: 'changeEmail' })
	public async changeEmail(
		@Args('data') input: ChangeEmailInput,
		@Authorized() user: User
	) {
		return this.accountService.changeEmail(user, input)
	}

	@Authorization()
	@Mutation(() => Boolean, { name: 'changePassword' })
	public async changePassword(
		@Args('data') input: ChangePasswordInput,
		@Authorized() user: User
	) {
		return this.accountService.changePassword(user, input)
	}
}
