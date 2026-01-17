import { Global, Module } from "@nestjs/common";
import { ConfigModule as NestConfigModule } from "@nestjs/config";
import databaseConfig from "./database.config";

@Global()
@Module({
  imports: [
    NestConfigModule.forRoot({
      load: [databaseConfig],
    }),
  ],
  exports: [NestConfigModule]
})
export class ConfigModule{}