import { Module } from '@nestjs/common';
import { NomHorasExtrasService } from './nom-horas-extras.service';
import { NomHorasExtrasController } from './nom-horas-extras.controller';

@Module({
  controllers: [NomHorasExtrasController],
  providers: [NomHorasExtrasService],
})
export class NomHorasExtrasModule {}
