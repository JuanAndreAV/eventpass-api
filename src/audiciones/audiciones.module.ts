import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AgrupacionIntegrada } from '../agrupacion-integrada/entities/agrupacion-integrada.entity';
import { EstudianteAgrupacion } from '../agrupacion-integrada/entities/estudiante-agrupacion.entity';
import { EquipoInterno } from '../equipo-interno/entities/equipo-interno.entity';
import { Estudiante } from '../estudiantes/entities/estudiante.entity';
import {
  AudicionesAdminController, AudicionesEvaluadorController, AudicionesResultadosController,
} from './audiciones.controller';
import { AudicionesService } from './audiciones.service';
import { AudicionValoracion } from './entities/audicion-valoracion.entity';
import { Audicion } from './entities/audicion.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Audicion, AudicionValoracion, EstudianteAgrupacion, Estudiante, AgrupacionIntegrada, EquipoInterno]),
    // JWT propio para la sesión del evaluador: otro secreto que el de las
    // cuentas, así una sesión de evaluador nunca sirve como sesión del panel.
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: `${config.get<string>('JWT_SECRET', 'secreto_desarrollo_medellin')}::evaluador-audicion`,
        signOptions: { expiresIn: '14h' },
      }),
    }),
  ],
  controllers: [AudicionesAdminController, AudicionesEvaluadorController, AudicionesResultadosController],
  providers: [AudicionesService],
})
export class AudicionesModule {}
