// src/boleta-pago/boleta-pago.controller.ts
import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { BoletaPagoService } from './boleta-pago.service';
import { BoletaPagoDto } from './dto/boleta-pago-dto';

@Controller('boleta-pago')
export class BoletaPagoController {
  constructor(private readonly boletaPagoService: BoletaPagoService) {}

  /**
   * Obtiene la boleta de pago detallada para un empleado en una nómina específica.
   * Endpoint: GET /boleta-pago/nomina/:nominaId/contrato/:contratoId
   */
  @Get('nomina/:nominaId/contrato/:contratoId')
  async getBoletaPago(
    @Param('nominaId', ParseIntPipe) nominaId: number,
    @Param('contratoId', ParseIntPipe) contratoId: number,
  ): Promise<BoletaPagoDto> {
    return this.boletaPagoService.getBoletaPago(nominaId, contratoId);
  }
}