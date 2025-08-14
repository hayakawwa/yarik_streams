import { createParamDecorator, ExecutionContext } from '@nestjs/common'
import { Request } from 'express'
import { GqlExecutionContext } from '@nestjs/graphql'
import { GqlContext } from '@/src/shared/types/gql-context.types'

export const UserAgent = createParamDecorator(
	(data: unknown, ctx: ExecutionContext) => {
		if (ctx.getType() === 'http') {
			const request = ctx.switchToHttp().getRequest<Request>()

			return request.headers['user-agent']
		} else {
			const context = GqlExecutionContext.create(ctx)
			return context.getContext<GqlExecutionContext & GqlContext>().req.headers[
				'user-agent'
			]
		}
	}
)
