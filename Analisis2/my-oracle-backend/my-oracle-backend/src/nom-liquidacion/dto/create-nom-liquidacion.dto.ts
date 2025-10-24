// create-nom-liquidacion.dto.ts (DEBE CONTENER ESTO EN EL BACKEND)
import { IsDateString, IsIn, IsInt, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, MaxLength, Min } from 'class-validator';

export class CreateNomLiquidacionDto {
  @IsInt()
  @IsNotEmpty({ message: 'El ID del contrato no puede estar vacío.' })
  conContratoId: number;

  @IsDateString()
  @IsNotEmpty({ message: 'La fecha de liquidación es requerida.' })
  liqFecha: string;

  @IsString()
  @IsNotEmpty({ message: 'El motivo de liquidación es requerido.' })
  @MaxLength(60)
  liqMotivo: string;

  @IsNumber()
  @Min(0)
  @IsOptional()
  liqVacaciones?: number;

  @IsNumber()
  @Min(0)
  @IsOptional()
  liqIndemnizacion?: number;

  @IsNumber()
  @Min(0)
  @IsOptional()
  liqBonosPendientes?: number;

  @IsNumber()
  @Min(0)
  @IsOptional()
  liqOtros?: number;

  @IsNumber()
  @Min(0)
  @IsOptional()
  liqDeducciones?: number;
  
  @IsNumber()
  @IsNotEmpty({ message: 'El monto total líquido es requerido.' })
  liqTotal: number;

  @IsString()
  @IsOptional()
  @MaxLength(4000)
  liqDetalle?: string;
}