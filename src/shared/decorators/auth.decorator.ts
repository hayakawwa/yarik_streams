import { applyDecorators, UseGuards } from '@nestjs/common'
import { GqlAuthGuard } from '@/src/shared/guards/GqlAuthGuard'

export function Authorization() {
	return applyDecorators(UseGuards(GqlAuthGuard))
}
