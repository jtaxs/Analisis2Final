// create-nom-audit-log.dto.ts (DEBE CONTENER ESTO EN EL BACKEND)
import { IsDateString, IsIn, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateNomAuditLogDto {
  @IsDateString()
  @IsOptional()
  audFecha?: string; // El backend puede manejar SYSDATE

  @IsString()
  @IsOptional()
  @MaxLength(120)
  audUsuario?: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  audAccion: string; // INSERT/UPDATE/DELETE/CALCULO

  @IsString()
  @IsNotEmpty()
  @MaxLength(60)
  audTabla: string;

  @IsString()
  @IsOptional()
  @MaxLength(120)
  audClave?: string;

  @IsString()
  @IsOptional()
  @MaxLength(4000)
  audDetalle?: string;
}