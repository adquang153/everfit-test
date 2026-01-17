import { Entity, Column, ManyToOne, JoinColumn, AfterLoad } from 'typeorm';
import { UnitGroup } from './unit-group.entity';
import { Unit } from './unit.entity';
import { BaseEntity } from 'src/common/base/base.entity';

@Entity('metrics')
export class Metric extends BaseEntity<Metric> {
  @Column({ type: 'varchar', length: 255 })
  username: string;

  @Column({ type: 'double', precision: 14, scale: 10 })
  value: number;

  @Column({ type: 'date' })
  date: Date | string;

  @Column({ type: 'double', precision: 14, scale: 10 })
  origin_value: number;

  @Column({ type: 'int', unsigned: true })
  unit_id: number;

  @Column({ type: 'int', unsigned: true })
  unit_group_id: number;

  @ManyToOne(() => UnitGroup, (unit_group) => unit_group.id, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'unit_group_id' })
  unit_group: UnitGroup;

  @ManyToOne(() => Unit, (unit) => unit.id, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'unit_id' })
  unit: Unit;
}
