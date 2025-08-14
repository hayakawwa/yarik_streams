import { Module } from '@nestjs/common'
import { CronService } from './cron.service'
import { ScheduleModule } from '@nestjs/schedule'
import { StorageService } from '@/src/modules/storage/storage.service'

@Module({
	imports: [ScheduleModule.forRoot()],
	providers: [CronService, StorageService]
})
export class CronModule {}
