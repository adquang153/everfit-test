import { Injectable } from '@nestjs/common';
import {
  MetricRepository,
  UnitGroupRepository,
  UnitRepository,
} from 'src/repositories';
import { CreateMetricDto, SearchMetricDto } from './metric.dto';
import { Metric, Unit, UnitGroup } from 'src/database/entities';
import { IPaginateDecorator } from 'src/common/interfaces/pagination.interface';
import { PaginateUtil } from 'src/utils/paginate.util';
import { SelectQueryBuilder } from 'typeorm';

@Injectable()
export class MetricService {
  constructor(
    private readonly metricRepository: MetricRepository,
    private readonly unitRepo: UnitRepository,
    private readonly unitGroupRepo: UnitGroupRepository,
  ) {}

  private generateQueryMetrics(
    searchData: SearchMetricDto,
    username: string,
  ): SelectQueryBuilder<Metric> {
    let query: SelectQueryBuilder<Metric> = this.metricRepository
      .createQueryBuilder('m')
      .where('m.username = :username', { username: username })
      .leftJoinAndSelect('m.unit_group', 'ug', 'ug.id = m.unit_group_id');

    if (searchData.start_date) {
      query = query.andWhere('m.date >= :startDate', {
        startDate: searchData.start_date,
      });
    }
    if (searchData.end_date) {
      query = query.andWhere('m.date <= :endDate', {
        endDate: searchData.end_date,
      });
    }

    if (searchData.unit_id) {
      query = query
        .innerJoinAndSelect(
          'units',
          'u',
          'u.id = :unitId and u.unit_group_id = m.unit_group_id',
          {
            unitId: searchData.unit_id,
          },
        )
        .addSelect('(m.origin_value / u.factor) - u.offset', 'convert_value');
    } else {
      query = query
        .innerJoinAndSelect('m.unit', 'u', 'u.id = m.unit_id')
        .addSelect('m.value', 'value')
        .addSelect('m.value', 'convert_value');
    }

    return query;
  }

  async getFullMetrics(searchData: SearchMetricDto, username: string) {
    const data = await this.generateQueryMetrics(searchData, username)
      .orderBy('m.date', 'ASC')
      .getRawAndEntities();

    return this.formatData(data);
  }

  async getMetricsByUsername(
    searchData: SearchMetricDto,
    pagination: IPaginateDecorator,
    username: string,
  ) {
    let query = this.generateQueryMetrics(searchData, username);

    const rows = await query
      .orderBy('m.created_at', 'DESC')
      .limit(pagination.size)
      .offset(pagination.offset)
      .getRawAndEntities();
    const count = await query.getCount();

    return PaginateUtil.parsePaginate(this.formatData(rows), count, pagination);
  }

  private formatData(data: { entities: Metric[]; raw: any[] }) {
    return data.entities.map((i, idx) => ({
      ...i,
      value: i.value ?? data.raw[idx].value,
      convert_value: data.raw[idx].convert_value,
      unit: { name: data.raw[idx].u_name },
    }));
  }

  async createMetric(data: CreateMetricDto, username: string) {
    const unit = await this.unitRepo.findOne({ where: { id: data.unit_id } });
    const metric = new Metric({
      ...data,
      username,
      origin_value: this.convertValToOrigin(data.value, unit),
      unit_group_id: unit.unit_group_id,
    });

    return this.metricRepository.save(metric);
  }

  private convertValToOrigin(value: number, unit: Unit) {
    return (value + unit.offset) * unit.factor;
  }
}
