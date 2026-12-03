import {
  BadRequestException, Body, Controller, Delete, Get, Headers, HttpCode, Param, ParseUUIDPipe, Patch, Post, Put,
  Query, Req, StreamableFile, UploadedFile, UseGuards, UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Throttle } from '@nestjs/throttler';
import { Roles } from '../auth/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Role } from '../auth/roles-enum/role.enum';
import { AudicionesService } from './audiciones.service';
import {
  ActualizarConfigDto, AspiranteManualDto, ConsultarResultadoDto, CrearAudicionDto, DecisionDto, GruposDto,
  GuardarValoracionDto, IngresarEvaluadorDto, InstrumentoCircularDto, InstrumentoDto, JornadaDto, MesaDto,
} from './dto/audiciones.dto';

type ReqUsuario = { user?: { id: string; email?: string } };
const quien = (req: ReqUsuario) => req.user?.email || req.user?.id || 'coordinación';
const CABECERA_SESION = 'x-evaluador-sesion';

// ================= COORDINACIÓN (panel central) =================
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.Admin, Role.Coordinacion)
@Controller('audiciones/admin')
export class AudicionesAdminController {
  constructor(private readonly service: AudicionesService) {}

  @Get()
  resumen() {
    return this.service.resumenCoordinacion();
  }

  @Post()
  crear(@Body() dto: CrearAudicionDto, @Req() req: ReqUsuario) {
    return this.service.crear(dto, quien(req));
  }

  @Post('finalizar')
  @HttpCode(200)
  finalizar(@Req() req: ReqUsuario) {
    return this.service.finalizar(quien(req));
  }

  @Patch('config')
  config(@Body() dto: ActualizarConfigDto, @Req() req: ReqUsuario) {
    return this.service.actualizarConfig(dto, quien(req));
  }

  @Post('circular')
  @HttpCode(200)
  actualizarCircular(@Req() req: ReqUsuario) {
    return this.service.actualizarCircular(quien(req));
  }

  @Put('circular/:grupo/instrumentos')
  guardarInstrumento(@Param('grupo') grupo: string, @Body() dto: InstrumentoCircularDto, @Req() req: ReqUsuario) {
    return this.service.guardarInstrumento(grupo, dto, quien(req));
  }

  @Delete('circular/:grupo/instrumentos/:instId')
  eliminarInstrumento(@Param('grupo') grupo: string, @Param('instId') instId: string, @Req() req: ReqUsuario) {
    return this.service.eliminarInstrumento(grupo, instId, quien(req));
  }

  @Post('token')
  @HttpCode(200)
  token(@Req() req: ReqUsuario) {
    return this.service.regenerarToken(quien(req));
  }

  @Post('jornada')
  @HttpCode(200)
  jornada(@Body() dto: JornadaDto, @Req() req: ReqUsuario) {
    return this.service.jornada(dto.cerrada, quien(req));
  }

  @Get('datos')
  datos() {
    return this.service.datosCoordinacion();
  }

  @Get('historial')
  historial() {
    return this.service.historial();
  }

  @Post('decisiones/:eaId')
  @HttpCode(200)
  decidir(@Param('eaId', ParseUUIDPipe) eaId: string, @Body() dto: DecisionDto, @Req() req: ReqUsuario) {
    return this.service.decidir(eaId, dto, quien(req));
  }

  @Post('aspirantes')
  agregar(@Body() dto: AspiranteManualDto, @Req() req: ReqUsuario) {
    return this.service.agregarAspirante(dto, quien(req));
  }

  @Delete('aspirantes/:eaId')
  quitar(@Param('eaId', ParseUUIDPipe) eaId: string, @Req() req: ReqUsuario) {
    return this.service.quitarAspirante(eaId, quien(req));
  }

  @Patch('aspirantes/:eaId/instrumento')
  instrumento(@Param('eaId', ParseUUIDPipe) eaId: string, @Body() dto: InstrumentoDto, @Req() req: ReqUsuario) {
    return this.service.asignarInstrumentoCoordinacion(eaId, dto.instrumentoCircular ?? null, quien(req));
  }

  @Get('aspirantes/plantilla')
  async plantilla() {
    const { archivo, nombre } = await this.service.plantilla();
    return new StreamableFile(archivo, {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      disposition: `attachment; filename="${nombre}"`,
    });
  }

  // ?dry=true (por defecto) solo valida; ?dry=false guarda. Multipart, campo "file".
  @Post('aspirantes/importar')
  @HttpCode(200)
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: 5 * 1024 * 1024 } }))
  importar(
    @UploadedFile() file: { originalname: string; buffer: Buffer } | undefined,
    @Query('dry') dry: string | undefined,
    @Req() req: ReqUsuario,
  ) {
    if (!file) throw new BadRequestException('Falta el archivo (campo "file").');
    if (!/\.(xlsx|csv)$/i.test(file.originalname)) throw new BadRequestException('El archivo debe ser .xlsx o .csv');
    return this.service.importar(file.buffer, dry !== 'false', quien(req));
  }

  @Post('publicar')
  @HttpCode(200)
  publicar(@Body() dto: GruposDto, @Req() req: ReqUsuario) {
    return this.service.publicar(dto.grupos, quien(req));
  }

  @Delete('publicar/:grupo')
  despublicar(@Param('grupo') grupo: string, @Req() req: ReqUsuario) {
    return this.service.despublicar(grupo, quien(req));
  }

  @Post('aplicar/:grupo')
  @HttpCode(200)
  aplicar(@Param('grupo') grupo: string, @Req() req: ReqUsuario) {
    return this.service.aplicar(grupo, quien(req));
  }
}

// ================= EVALUADOR (enlace público con token) =================
// Varios evaluadores comparten la red del lugar (misma IP) y se guarda con
// cada nota: el límite global de 60/min se quedaría corto.
@Throttle({ default: { ttl: 60_000, limit: 900 } })
@Controller('audiciones/evaluar')
export class AudicionesEvaluadorController {
  constructor(private readonly service: AudicionesService) {}

  @Get(':token')
  info(@Param('token') token: string) {
    return this.service.infoEnlace(token);
  }

  // Límite estricto (por IP): evita probar documentos al azar, pero deja
  // entrar a toda una mesa que comparte la red del lugar
  @Throttle({ default: { ttl: 60_000, limit: 30 } })
  @Post(':token/ingresar')
  @HttpCode(200)
  ingresar(@Param('token') token: string, @Body() dto: IngresarEvaluadorDto) {
    return this.service.ingresar(token, dto.documento);
  }

  @Get(':token/datos')
  async datos(@Param('token') token: string, @Headers(CABECERA_SESION) ses?: string) {
    const { a, s } = await this.service.sesion(token, ses);
    return this.service.datosEvaluador(a, s);
  }

  @Put(':token/valoraciones/:eaId')
  async guardar(
    @Param('token') token: string,
    @Param('eaId', ParseUUIDPipe) eaId: string,
    @Body() dto: GuardarValoracionDto,
    @Headers(CABECERA_SESION) ses?: string,
  ) {
    const { a, s } = await this.service.sesion(token, ses);
    return this.service.guardarValoracion(a, s, eaId, dto);
  }

  @Patch(':token/aspirantes/:eaId/instrumento')
  async instrumento(
    @Param('token') token: string,
    @Param('eaId', ParseUUIDPipe) eaId: string,
    @Body() dto: InstrumentoDto,
    @Headers(CABECERA_SESION) ses?: string,
  ) {
    const { a, s } = await this.service.sesion(token, ses);
    return this.service.asignarInstrumento(a, eaId, dto.instrumentoCircular ?? null, s.nombre);
  }

  @Get(':token/resultado/:eaId')
  async resultado(
    @Param('token') token: string,
    @Param('eaId', ParseUUIDPipe) eaId: string,
    @Headers(CABECERA_SESION) ses?: string,
  ) {
    const { a } = await this.service.sesion(token, ses);
    return this.service.resultadoParaEvaluador(a, eaId);
  }

  @Patch(':token/mesa')
  async mesa(@Param('token') token: string, @Body() dto: MesaDto, @Headers(CABECERA_SESION) ses?: string) {
    const { a, s } = await this.service.sesion(token, ses);
    return this.service.mesa(a, s, dto);
  }
}

// ================= RESULTADOS (enlace público por documento) =================
@Controller('audiciones/resultados')
export class AudicionesResultadosController {
  constructor(private readonly service: AudicionesService) {}

  @Throttle({ default: { ttl: 60_000, limit: 20 } })
  @Post('consultar')
  @HttpCode(200)
  consultar(@Body() dto: ConsultarResultadoDto) {
    return this.service.consultarResultado(dto.documento);
  }
}
