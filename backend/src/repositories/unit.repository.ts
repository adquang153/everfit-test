import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Unit as Entity } from 'src/database/entities';
import { DataSource, Repository } from 'typeorm';

@Injectable()
export class UnitRepository extends Repository<Entity> {
  constructor(
    dataSource: DataSource,
    @InjectRepository(Entity)
    public readonly repo: Repository<Entity>,
  ) {
    super(Entity, dataSource.createEntityManager());
  }
}
