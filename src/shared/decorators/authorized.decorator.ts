import { createParamDecorator, ExecutionContext } from '@nestjs/common'
import { User } from '@prisma/generated'
import { GqlExecutionContext } from '@nestjs/graphql'
import type { Request } from 'express'
import { GqlContext } from '@/src/shared/types/gql-context.types'

export const Authorized = createParamDecorator(
	(data: keyof User, ctx: ExecutionContext) => {
		let user: User

		if (ctx.getType() === 'http') {
			user = ctx.switchToHttp().getRequest<Request>().user as User
		} else {
			const context = GqlExecutionContext.create(ctx)
			user = context.getContext<GqlExecutionContext & GqlContext>().req
				.user as User
		}

		return data ? user[data] : user
	}
)
