import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LibroSalariosService } from './libro-salarios.service';
import { NomNominaDetalle } from '../nom-nomina-detalle/entities/nom-nomina-detalle.entity';
import { LibroSalariosLineaDto } from './dto/libro-salarios-linea.dto';

// Mock del QueryBuilder de TypeORM
const mockQueryBuilder = {
  innerJoin: jest.fn().mockReturnThis(),
  select: jest.fn().mockReturnThis(),
  addSelect: jest.fn().mockReturnThis(),
  where: jest.fn().mockReturnThis(),
  groupBy: jest.fn().mockReturnThis(),
  orderBy: jest.fn().mockReturnThis(),
  getRawMany: jest.fn(),
};

// Mock del Repository
const mockRepository = {
  createQueryBuilder: jest.fn().mockReturnValue(mockQueryBuilder),
};

describe('LibroSalariosService', () => {
  let service: LibroSalariosService;
  let repository: Repository<NomNominaDetalle>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        LibroSalariosService,
        {
          // Provee un mock para la entidad NomNominaDetalle
          provide: getRepositoryToken(NomNominaDetalle),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<LibroSalariosService>(LibroSalariosService);
    repository = module.get<Repository<NomNominaDetalle>>(
      getRepositoryToken(NomNominaDetalle),
    );
  });

  it('debe estar definido', () => {
    expect(service).toBeDefined();
  });

  // Prueba clave para verificar la ejecución del QueryBuilder y el mapeo de resultados
  it('debe generar el libro de salarios para un año dado y mapear correctamente los resultados', async () => {
    const anio = 2024;
    
    // Datos crudos simulados (lo que devuelve getRawMany)
    const rawData = [
      {
        empleadoId: 5,
        nombreCompleto: 'Laura Hernández',
        dpi: '1234567890105',
        fechaIngreso: '2024-02-20T06:00:00.000Z',
        puesto: 'Ingeniero de Software',
        igssAfiliacion: null,
        totalSueldoOrdinario: '10000.50',
        totalHorasExtra: '500.00',
        totalBonificacionIncentivo: '250.00',
        totalOtrasBonificaciones: '0.00',
        totalAguinaldo: '5000.00',
        totalBono14: '5000.00',
        totalIgss: '485.53',
        totalIsr: '100.00',
        totalPrestamos: '200.00',
        totalAnticipos: '0.00',
        totalJudiciales: '0.00',
        totalDevengado: '20750.50',
        totalDeducciones: '785.53',
        totalLiquido: '19964.97',
      },
    ];

    // Resultado esperado después del parseo (strings a números) en el servicio
    const expectedResult: LibroSalariosLineaDto[] = [
      {
        empleadoId: 5,
        nombreCompleto: 'Laura Hernández',
        dpi: '1234567890105',
        fechaIngreso: '2024-02-20T06:00:00.000Z' as any, // Tipo Date pero viene como string del DB
        puesto: 'Ingeniero de Software',
        igssAfiliacion: null,
        totalSueldoOrdinario: 10000.5,
        totalHorasExtra: 500.0,
        totalBonificacionIncentivo: 250.0,
        totalOtrasBonificaciones: 0.0,
        totalAguinaldo: 5000.0,
        totalBono14: 5000.0,
        totalIgss: 485.53,
        totalIsr: 100.0,
        totalPrestamos: 200.0,
        totalAnticipos: 0.0,
        totalJudiciales: 0.0,
        totalDevengado: 20750.5,
        totalDeducciones: 785.53,
        totalLiquido: 19964.97,
      },
    ];
    
    // Configurar el mock para devolver los datos crudos
    mockQueryBuilder.getRawMany.mockResolvedValue(rawData);

    // Llamar al método
    const result = await service.getLibroSalarios(anio);

    // 1. Verificar que se llama a createQueryBuilder
    expect(repository.createQueryBuilder).toHaveBeenCalledWith('detalle');

    // 2. Verificar el filtro de año
    expect(mockQueryBuilder.where).toHaveBeenCalledWith(
      'EXTRACT(YEAR FROM periodo.pnoFechaFin) = :anio',
      { anio: 2024 },
    );
    
    // 3. Verificar que se ejecuta el query
    expect(mockQueryBuilder.getRawMany).toHaveBeenCalled();

    // 4. Verificar que el resultado tiene el formato correcto (parsing de strings a numbers)
    expect(result).toEqual(expectedResult);
    expect(typeof result[0].totalSueldoOrdinario).toBe('number');
    expect(result[0].totalDevengado).toBe(20750.5);
  });

  // Prueba para asegurar el manejo de valores nulos o no definidos durante el parseo
  it('debe manejar los datos crudos con valores nulos y parsearlos a 0', async () => {
    const anio = 2023;
    
    const rawDataWithNulls = [
      {
        empleadoId: 6,
        nombreCompleto: 'Otro Empleado',
        dpi: '9876543210987',
        fechaIngreso: '2023-01-01T06:00:00.000Z',
        puesto: 'Gerente',
        igssAfiliacion: '123456',
        totalSueldoOrdinario: '5000',
        totalHorasExtra: null, // Valor nulo
        totalBonificacionIncentivo: '250.00',
        totalOtrasBonificaciones: '0', // Cero como string
        totalAguinaldo: '1000.5',
        totalBono14: '1000.5',
        totalIgss: '100',
        totalIsr: null, // Valor nulo
        totalPrestamos: null,
        totalAnticipos: null,
        totalJudiciales: null,
        totalDevengado: '7251',
        totalDeducciones: '100',
        totalLiquido: '7151',
      },
    ];
    
    const expectedResult: LibroSalariosLineaDto[] = [
      {
        empleadoId: 6,
        nombreCompleto: 'Otro Empleado',
        dpi: '9876543210987',
        fechaIngreso: '2023-01-01T06:00:00.000Z' as any,
        puesto: 'Gerente',
        igssAfiliacion: '123456',
        totalSueldoOrdinario: 5000,
        totalHorasExtra: 0, // Debe ser 0 gracias al parseo
        totalBonificacionIncentivo: 250.0,
        totalOtrasBonificaciones: 0, // Debe ser 0
        totalAguinaldo: 1000.5,
        totalBono14: 1000.5,
        totalIgss: 100,
        totalIsr: 0, // Debe ser 0 gracias al parseo
        totalPrestamos: 0,
        totalAnticipos: 0,
        totalJudiciales: 0,
        totalDevengado: 7251,
        totalDeducciones: 100,
        totalLiquido: 7151,
      },
    ];

    mockQueryBuilder.getRawMany.mockResolvedValue(rawDataWithNulls);

    const result = await service.getLibroSalarios(anio);
    
    // Verificación de la llamada al filtro (2023)
    expect(mockQueryBuilder.where).toHaveBeenCalledWith(
      'EXTRACT(YEAR FROM periodo.pnoFechaFin) = :anio',
      { anio: 2023 },
    );
    expect(result).toEqual(expectedResult);
    expect(result[0].totalHorasExtra).toBe(0);
    expect(result[0].totalIsr).toBe(0);
  });
});