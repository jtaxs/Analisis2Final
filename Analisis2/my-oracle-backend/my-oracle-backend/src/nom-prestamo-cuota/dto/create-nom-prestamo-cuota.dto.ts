// create-nom-prestamo-cuota.dto.ts (DEBE CONTENER ESTO EN EL BACKEND)
import { IsDateString, IsIn, IsInt, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, MaxLength } from 'class-validator';

export class CreateNomPrestamoCuotaDto {
  @IsInt()
  @IsNotEmpty({ message: 'El ID del préstamo no puede estar vacío.' })
  prePrestamoId: number;

  @IsInt()
  @IsPositive()
  @IsNotEmpty({ message: 'El número de cuota no puede estar vacío.' })
  prcNumero: number;

  @IsDateString()
  @IsNotEmpty({ message: 'La fecha pactada no puede estar vacía.' })
  prcFechaPractada: string;

  @IsNumber()
  @IsNotEmpty({ message: 'El monto total no puede estar vacío.' })
  prcMontoTotal: number;
  
  @IsNumber()
  @IsOptional()
  prcMontoCapital?: number;

  @IsNumber()
  @IsOptional()
  prcMontoInteres?: number;

  @IsString()
  @IsOptional()
  @IsIn(['S', 'N'])
  prcPagada?: string;

  @IsDateString()
  @IsOptional()
  prcFechaPago?: string;
}