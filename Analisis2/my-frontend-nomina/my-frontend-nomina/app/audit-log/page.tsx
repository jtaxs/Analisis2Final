// app/audit-log/page.tsx
"use client";
import React, { useState, useEffect } from 'react';
import { getAuditLogs } from '@/lib/services/auditLogService';
import AppLayout from '@/components/AppLayout';
import AuditLogForm from '@/components/AuditLogForm';
import {
  Typography, TableContainer, Table, TableHead, TableRow, TableCell, TableBody, Paper,
  CircularProgress, Alert, Box, IconButton, Container
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';

interface AuditLog {
  audLogId?: number;
  audFecha: string;
  audUsuario: string;
  audAccion: string;
  audTabla: string;
  audClave: string;
  audDetalle: string;
}

const AuditLogPage: React.FC = () => {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      setLoading(true);
      const data = await getAuditLogs();
      setLogs(data);
    } catch (err) {
      setError('No se pudo cargar el registro de auditoría.');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (log: AuditLog) => {
    setSelectedLog(log);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedLog(null);
  };

  const handleDummySubmit = () => { handleCloseModal(); };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('es-GT', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
  };

  if (loading) return (<AppLayout><Box sx={{ textAlign: 'center', mt: 4 }}><CircularProgress /><Typography variant="body1">Cargando registros de auditoría...</Typography></Box></AppLayout>);
  if (error && !loading) return (<AppLayout><Box sx={{ mt: 4 }}><Alert severity="error">{error}</Alert></Box></AppLayout>);

  return (
    <AppLayout>
      <Container maxWidth="xl">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h4" component="h1">Registro de Auditoría</Typography>
          {/* El botón de agregar está intencionalmente OMITIDO */}
        </Box>

        <Paper elevation={3}>
          <TableContainer sx={{ maxHeight: 700 }}>
            <Table stickyHeader size="small">
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Fecha</TableCell>
                  <TableCell>Usuario</TableCell>
                  <TableCell>Acción</TableCell>
                  <TableCell>Tabla</TableCell>
                  <TableCell>Clave</TableCell>
                  <TableCell align="right">Detalle</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {logs.map((log) => (
                  <TableRow key={log.audLogId}>
                    <TableCell>{log.audLogId}</TableCell>
                    <TableCell>{formatDate(log.audFecha)}</TableCell>
                    <TableCell>{log.audUsuario || 'Sistema'}</TableCell>
                    <TableCell>{log.audAccion}</TableCell>
                    <TableCell>{log.audTabla}</TableCell>
                    <TableCell>{log.audClave}</TableCell>
                    <TableCell align="right">
                      {/* Botón para ver el detalle de la fila */}
                      <IconButton color="primary" onClick={() => handleOpenModal(log)}>
                        <VisibilityIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>

        <AuditLogForm 
          open={isModalOpen} 
          onClose={handleCloseModal} 
          onSubmit={handleDummySubmit} 
          initialData={selectedLog}
        />
      </Container>
    </AppLayout>
  );
};

export default AuditLogPage;