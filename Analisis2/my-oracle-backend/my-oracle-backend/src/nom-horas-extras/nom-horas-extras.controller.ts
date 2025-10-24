import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { NomHorasExtrasService } from './nom-horas-extras.service';
import { CreateNomHorasExtraDto } from './dto/create-nom-horas-extra.dto';
import { UpdateNomHorasExtraDto } from './dto/update-nom-horas-extra.dto';

@Controller('nom-horas-extras')
export class NomHorasExtrasController {
  constructor(private readonly nomHorasExtrasService: NomHorasExtrasService) {}

  @Post()
  create(@Body() createNomHorasExtraDto: CreateNomHorasExtraDto) {
    return this.nomHorasExtrasService.create(createNomHorasExtraDto);
  }

  @Get()
  findAll() {
    return this.nomHorasExtrasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.nomHorasExtrasService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateNomHorasExtraDto: UpdateNomHorasExtraDto) {
    return this.nomHorasExtrasService.update(+id, updateNomHorasExtraDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.nomHorasExtrasService.remove(+id);
  }
}
