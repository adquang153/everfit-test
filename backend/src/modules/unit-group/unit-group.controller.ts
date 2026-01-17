import { Controller, Get } from '@nestjs/common';
import { UnitGroupService } from './unit-group.service';

@Controller('unit-groups')
export class UnitGroupController {
  constructor(private readonly unitGroupService: UnitGroupService) {}

  @Get()
  getAllUnitGroups() {
    return this.unitGroupService.getAllUnitGroups();
  }
}
