// create-nom-prestamo.dto.ts (DEBE CONTENER ESTO EN EL BACKEND)
import { IsDateString, IsIn, IsInt, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, MaxLength, Min } from 'class-validator';

export class CreateNomPrestamoDto {
  @IsInt()
  @IsNotEmpty({ message: 'El ID del contrato no puede estar vacío.' })
  conContratoId: number;

  @IsDateString()
  @IsNotEmpty({ message: 'La fecha del préstamo no puede estar vacía.' })
  preFecha: string;

  @IsNumber()
  @IsPositive()
  @IsNotEmpty({ message: 'El monto es requerido.' })
  preMonto: number;

  @IsNumber()
  @Min(0)
  @IsOptional()
  preTasaAnual?: number;

  @IsInt()
  @IsPositive()
  @IsNotEmpty({ message: 'El plazo en meses es requerido.' })
  prePlazoMeses: number;

  @IsString()
  @IsOptional()
  @IsIn(['ACTIVO', 'LIQUIDADO', 'ANULADO'])
  @MaxLength(20)
  preEstado?: string;

  @IsString()
  @IsOptional()
  @MaxLength(400)
  preObservaciones?: string;
}