import { Global, Module } from '@nestjs/common';
import { repositories } from '.';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Metric, Unit, UnitGroup } from 'src/database/entities';

@Global()
@Module({
  imports: [TypeOrmModule.forFeature([Metric, Unit, UnitGroup])],
  providers: repositories,
  exports: repositories,
})
export class RepositoryModule {}
