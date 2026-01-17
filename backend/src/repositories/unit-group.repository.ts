import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UnitGroup as Entity } from 'src/database/entities';
import { DataSource, Repository } from 'typeorm';

@Injectable()
export class UnitGroupRepository extends Repository<Entity> {
  constructor(
    dataSource: DataSource,
    @InjectRepository(Entity)
    public readonly repo: Repository<Entity>,
  ) {
    super(Entity, dataSource.createEntityManager());
  }
}
