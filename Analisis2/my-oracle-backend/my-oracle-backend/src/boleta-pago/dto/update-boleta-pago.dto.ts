import { PartialType } from '@nestjs/mapped-types';
import { CreateBoletaPagoDto } from './create-boleta-pago.dto';

export class UpdateBoletaPagoDto extends PartialType(CreateBoletaPagoDto) {}
