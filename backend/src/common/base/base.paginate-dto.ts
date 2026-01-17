import { IsNumber, IsOptional } from 'class-validator';
import { DEFAULT_PAGINATE } from '../constants/paginate';
import { Transform } from 'class-transformer';

export class BasePaginateDto {
  @IsOptional()
  @IsNumber()
  @Transform(({ value }) => Number(value))
  page?: number = DEFAULT_PAGINATE.page;

  @IsOptional()
  @IsNumber()
  @Transform(({ value }) => Number(value))
  size?: number = DEFAULT_PAGINATE.size;
}
