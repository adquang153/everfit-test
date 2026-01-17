import { Injectable } from '@nestjs/common';
import { UnitGroupRepository } from '../../repositories/unit-group.repository';

@Injectable()
export class UnitGroupService {
  constructor(private readonly unitGroupRepo: UnitGroupRepository) {}

  getAllUnitGroups() {
    return this.unitGroupRepo.find({
      relations: ['units'],
    });
  }
}
