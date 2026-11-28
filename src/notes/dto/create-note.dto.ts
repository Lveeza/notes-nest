import {
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
  IsArray,
  ArrayMaxSize,
  IsOptional,
} from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateNoteDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  text!: string;

  @IsOptional()
  @Transform(({ value }) =>
    Array.isArray(value)
      ? [
          ...new Set(
            value.map((v) =>
              typeof v === 'string' ? v.trim().toLowerCase() : v,
            ),
          ),
        ]
      : value,
  )
  @IsArray()
  @ArrayMaxSize(10)
  @IsString({ each: true })
  @MinLength(1, { each: true })
  @MaxLength(30, { each: true })
  tags?: string[];
}
