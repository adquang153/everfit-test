import { Transform } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { BasePaginateDto } from 'src/common/base/base.paginate-dto';

export class CreateMetricDto {
  @IsNotEmpty()
  date: string;

  @IsNotEmpty()
  @IsNumber()
  @Transform(({ value }) => Number(value))
  value: number;

  @IsNotEmpty()
  @IsNumber()
  @Transform(({ value }) => Number(value))
  unit_id: number;
}

export class SearchMetricDto extends BasePaginateDto {
  @IsOptional()
  @IsString()
  start_date: string;

  @IsOptional()
  @IsString()
  end_date: string;

  @IsOptional()
  @IsNumber()
  @Transform(({ value }) => Number(value))
  unit_id: number;
}
