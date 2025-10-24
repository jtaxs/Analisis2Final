// lib/services/auditLogService.ts
import api from '../api';

const AUDIT_LOG_URL = '/nom-audit-log';

export const getAuditLogs = async () => {
  // Este es el único método que el frontend usará activamente
  const response = await api.get(AUDIT_LOG_URL);
  return response.data;
};

// Los métodos create/update/delete se dejan en el servicio por completitud,
// pero el frontend NO los invoca para Auditoría.
// ... (código para createAuditLog, updateAuditLog, deleteAuditLog)