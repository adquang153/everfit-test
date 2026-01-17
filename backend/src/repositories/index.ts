export * from './metric.repository';
export * from './unit-group.repository';
export * from './unit.repository';

import { MetricRepository } from './metric.repository';
import { UnitGroupRepository } from './unit-group.repository';
import { UnitRepository } from './unit.repository';

export const repositories = [
  MetricRepository,
  UnitGroupRepository,
  UnitRepository,
];
