import { Module } from '@nestjs/common';
import { CatController } from './cat.controller';
import { CatService } from './cat.service';

@Module({
  controllers: [CatController], //nest g controller cat
  providers: [CatService] //nest g service cat
})
export class CatModule {}
