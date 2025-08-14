import { Module } from '@nestjs/common'
import { ProfileService } from './profile.service'
import { ProfileResolver } from './profile.resolver'
import { StorageService } from '@/src/modules/storage/storage.service'

@Module({
	providers: [ProfileResolver, ProfileService, StorageService]
})
export class ProfileModule {}
