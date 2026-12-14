import { Module } from '@nestjs/common';
import { ChargesModule } from '../charges/charges.module';
import { ImportsController } from './imports.controller';
import { ImportsService } from './imports.service';
import { RevenueParserService } from './revenue-parser.service';

@Module({
  imports: [ChargesModule],
  controllers: [ImportsController],
  providers: [ImportsService, RevenueParserService],
  exports: [ImportsService],
})
export class ImportsModule {}
