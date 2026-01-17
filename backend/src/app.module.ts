import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { Metric, Unit, UnitGroup } from './database/entities';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MetricModule } from './modules/metric/metric.module';
import { UnitGroupModule } from './modules/unit-group/unit-group.module';
import { RepositoryModule } from './repositories/repository.module';
import { ConfigModule } from './configs/config.module';
import { ConfigService } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule,
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        return {
          type: 'mysql',
          host: configService.get('database.host'),
          port: configService.get('database.port'),
          username: configService.get('database.username'),
          password: configService.get('database.password'),
          database: configService.get('database.name'),

          entities: [Metric, Unit, UnitGroup],
          synchronize: false,
          migrationsTableName: 'migrations',
          logging: true,
        };
      },
    }),

    RepositoryModule,
    MetricModule,
    UnitGroupModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
