import {
  DataSource,
  EntitySubscriberInterface,
  InsertEvent,
  UpdateEvent,
  RemoveEvent
} from 'typeorm';
import { Injectable } from '@nestjs/common';

// Entidades
import { NomDepartamento } from '../nom-departamento/entities/nom-departamento.entity';
import { NomPuesto } from '../nom-puesto/entities/nom-puesto.entity';
import { NomTipoContrato } from '../nom-tipo-contrato/entities/nom-tipo-contrato.entity';
import { NomEmpleado } from '../nom-empleado/entities/nom-empleado.entity';
import { NomContrato } from '../nom-contrato/entities/nom-contrato.entity';
import { NomAusencia } from '../nom-ausencia/entities/nom-ausencia.entity';
import { NomVacacion } from '../nom-vacacion/entities/nom-vacacion.entity';
import { NomAuditLog } from '../nom-audit-log/entities/nom-audit-log.entity';

@Injectable()
export class AuditSubscriber implements EntitySubscriberInterface<any> {
  constructor(dataSource: DataSource) {
    dataSource.subscribers.push(this as any);
  }

  private entitiesToAudit = [
    NomDepartamento, 
    NomPuesto, 
    NomTipoContrato, 
    NomEmpleado, 
    NomContrato,
    NomAusencia,
    NomVacacion,
  ];

  private isAuditedEntity(target: Function | string): boolean {
    return this.entitiesToAudit.includes(target as any);
  }

  async afterInsert(event: InsertEvent<any>) {
    if (this.isAuditedEntity(event.metadata.target)) {
      await this.createAuditLog(event, 'INSERT');
    }
  }

  async beforeUpdate(event: UpdateEvent<any>) {
    if (this.isAuditedEntity(event.metadata.target) && event.updatedColumns.length > 0) {
      await this.createAuditLog(event, 'UPDATE');
    }
  }

  async beforeRemove(event: RemoveEvent<any>) {
    if (this.isAuditedEntity(event.metadata.target)) {
      await this.createAuditLog(event, 'DELETE');
    }
  }

  private async createAuditLog(event: InsertEvent<any> | UpdateEvent<any> | RemoveEvent<any>, action: string) {
    const repository = event.manager.getRepository(NomAuditLog);
    const entityName = event.metadata.tableName;

    let claveAfectada = 'N/A';

    if (event.entity) {
      try {
        claveAfectada = event.metadata.primaryColumns
          .map(column => event.entity[column.propertyName])
          .join(',');
      } catch (e) {
        // Manejo de error
      }
    }

    const usuario = 'API_AUTOMATIC_SERVICE';
    const log = new NomAuditLog();
    log.audFecha = new Date();
    log.audUsuario = usuario;
    log.audAccion = action;
    log.audTabla = entityName;
    log.audClave = claveAfectada;

    const entityData = action === 'DELETE'
      ? (event as RemoveEvent<any>).databaseEntity
      : event.entity;

    log.audDetalle = JSON.stringify(entityData, (key, value) =>
      value instanceof Date ? value.toISOString() : value
    );

    await repository.save(log);
  }
}
