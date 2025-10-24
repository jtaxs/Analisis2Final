// create-nom-vacacion.dto.ts (DEBE CONTENER ESTO EN EL BACKEND)
import { IsDateString, IsIn, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength, Min, IsPositive } from 'class-validator';

export class CreateNomVacacionDto {
  @IsInt()
  @IsNotEmpty()
  conContratoId: number;

  @IsDateString()
  @IsNotEmpty()
  vacFechaInicio: string;

  @IsDateString()
  @IsNotEmpty()
  vacFechaFin: string;

  @IsNumber()
  @IsPositive()
  @IsNotEmpty()
  vacDias: number;

  @IsString()
  @IsOptional()
  @IsIn(['S', 'N'])
  vacPagadas?: string;

  @IsString()
  @IsOptional()
  @MaxLength(400)
  vacObservaciones?: string;
}