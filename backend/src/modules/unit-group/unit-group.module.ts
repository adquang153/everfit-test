import { Module } from '@nestjs/common';
import { UnitGroupController } from './unit-group.controller';
import { UnitGroupService } from './unit-group.service';

@Module({
  controllers: [UnitGroupController],
  providers: [UnitGroupService],
  exports: [UnitGroupService],
})
export class UnitGroupModule {}
