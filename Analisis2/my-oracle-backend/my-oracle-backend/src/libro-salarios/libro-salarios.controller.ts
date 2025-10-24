import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { LibroSalariosService } from './libro-salarios.service';
import { LibroSalariosLineaDto } from './dto/libro-salarios-linea.dto';

@Controller('libro-salarios')
export class LibroSalariosController {
  constructor(private readonly libroSalariosService: LibroSalariosService) {}

  /**
   * Obtiene el reporte del Libro de Salarios para un año específico
   * @param anio El año (ej. 2024)
   */
  @Get(':anio')
  async getLibroSalarios(
    @Param('anio', ParseIntPipe) anio: number,
  ): Promise<LibroSalariosLineaDto[]> {
    return this.libroSalariosService.getLibroSalarios(anio);
  }
}