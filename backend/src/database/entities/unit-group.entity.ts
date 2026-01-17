import {
  Entity,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Unique,
  OneToMany,
} from 'typeorm';
import { Unit } from './unit.entity';
import { BaseEntity } from 'src/common/base/base.entity';

@Entity('unit_groups')
@Unique(['name'])
export class UnitGroup extends BaseEntity<UnitGroup> {
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToMany(() => Unit, (unit) => unit.unit_group)
  units: Unit[];
}
