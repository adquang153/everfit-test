import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { UnitGroup } from './unit-group.entity';
import { BaseEntity } from 'src/common/base/base.entity';

@Entity('units')
export class Unit extends BaseEntity<Unit> {
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'double', precision: 14, scale: 10 })
  factor: number;

  @Column({ type: 'double', precision: 14, scale: 10 })
  offset: number;

  @Column({ type: 'int', unsigned: true })
  unit_group_id: number;

  @ManyToOne(() => UnitGroup, (unit_group) => unit_group.id, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'unit_group_id' })
  unit_group: UnitGroup;
}
