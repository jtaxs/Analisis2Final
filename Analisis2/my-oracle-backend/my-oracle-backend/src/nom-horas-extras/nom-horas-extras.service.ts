import { Injectable } from '@nestjs/common';
import { CreateNomHorasExtraDto } from './dto/create-nom-horas-extra.dto';
import { UpdateNomHorasExtraDto } from './dto/update-nom-horas-extra.dto';

@Injectable()
export class NomHorasExtrasService {
  create(createNomHorasExtraDto: CreateNomHorasExtraDto) {
    return 'This action adds a new nomHorasExtra';
  }

  findAll() {
    return `This action returns all nomHorasExtras`;
  }

  findOne(id: number) {
    return `This action returns a #${id} nomHorasExtra`;
  }

  update(id: number, updateNomHorasExtraDto: UpdateNomHorasExtraDto) {
    return `This action updates a #${id} nomHorasExtra`;
  }

  remove(id: number) {
    return `This action removes a #${id} nomHorasExtra`;
  }
}
