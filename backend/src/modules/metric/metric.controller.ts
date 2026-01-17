import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { MetricService } from './metric.service';
import { CreateMetricDto, SearchMetricDto } from './metric.dto';
import { Username } from 'src/decorators/username.decorator';
import { Pagination } from 'src/decorators/pagination.decorator';
import { IPaginateDecorator } from 'src/common/interfaces/pagination.interface';
import { ConfigService } from '@nestjs/config';

@Controller('metrics')
export class MetricController {
  constructor(
    private readonly metricService: MetricService,
    private readonly configService: ConfigService,
  ) {}

  @Get()
  async getMetrics(
    @Query() searchData: SearchMetricDto,
    @Username() username: string,
    @Pagination() pagination: IPaginateDecorator,
  ) {
    return this.metricService.getMetricsByUsername(
      searchData,
      pagination,
      username,
    );
  }

  @Get('/all')
  async getFullMetrics(
    @Query() searchData: SearchMetricDto,
    @Username() username: string,
  ) {
    return this.metricService.getFullMetrics(searchData, username);
  }

  @Post()
  async createMetric(
    @Body() body: CreateMetricDto,
    @Username() username: string,
  ) {
    return this.metricService.createMetric(body, username);
  }
}
