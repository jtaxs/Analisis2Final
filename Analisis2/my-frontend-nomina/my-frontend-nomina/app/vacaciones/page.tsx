// app/vacaciones/page.tsx
"use client";
import React, { useState, useEffect } from 'react';
import { getVacaciones, createVacacion, updateVacacion, deleteVacacion } from '@/lib/services/vacacionService';
import AppLayout from '@/components/AppLayout';
import VacacionForm from '@/components/VacacionForm';
import {
  Typography, TableContainer, Table, TableHead, TableRow, TableCell, TableBody, Paper,
  CircularProgress, Alert, Box, Button, IconButton, Dialog, DialogTitle, DialogContent,
  DialogContentText, DialogActions, Container
} from '@mui/material';
import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';

interface Vacacion {
  vacVacacionId?: number;
  conContratoId: number;
  vacFechaInicio: string;
  vacFechaFin: string;
  vacDias: number;
  vacPagadas: string;
  vacObservaciones?: string;
}

const VacacionPage: React.FC = () => {
  const [vacaciones, setVacaciones] = useState<Vacacion[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedVacacion, setSelectedVacacion] = useState<Vacacion | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState<boolean>(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  useEffect(() => {
    fetchVacaciones();
  }, []);

  const fetchVacaciones = async () => {
    try {
      setLoading(true);
      const data = await getVacaciones();
      setVacaciones(data);
    } catch (err) {
      setError('No se pudo cargar la lista de vacaciones.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (data: Vacacion) => {
    try {
      await createVacacion(data);
      fetchVacaciones();
    } catch (err: any) {
      const message = err.response?.data?.message || 'Error al crear la vacación.';
      setError(message);
    }
  };

  const handleUpdate = async (data: Vacacion) => {
    if (selectedVacacion?.vacVacacionId) {
      try {
        await updateVacacion(selectedVacacion.vacVacacionId, data);
        fetchVacaciones();
      } catch (err: any) {
        const message = err.response?.data?.message || 'Error al actualizar la vacación.';
        setError(message);
      }
    }
  };

  const handleDelete = async () => {
    if (deleteId) {
      try {
        await deleteVacacion(deleteId);
        fetchVacaciones();
      } catch (err) {
        setError('Error al eliminar la vacación.');
      } finally {
        setIsDeleteDialogOpen(false);
        setDeleteId(null);
      }
    }
  };

  const handleOpenModal = (vacacion?: Vacacion) => {
    setSelectedVacacion(vacacion || null);
    setIsModalOpen(true);
    setError(null);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedVacacion(null);
  };

  const handleOpenDeleteDialog = (id: number) => {
    setDeleteId(id);
    setIsDeleteDialogOpen(true);
  };

  const handleCloseDeleteDialog = () => {
    setIsDeleteDialogOpen(false);
    setDeleteId(null);
  };
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-GT', { year: 'numeric', month: '2-digit', day: '2-digit' });
  };

  if (loading) return (<AppLayout><Box sx={{ textAlign: 'center', mt: 4 }}><CircularProgress /><Typography variant="body1">Cargando registros de vacaciones...</Typography></Box></AppLayout>);

  return (
    <AppLayout>
      <Container maxWidth="xl">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h4" component="h1">Registro de Vacaciones</Typography>
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpenModal()}>Registrar Vacaciones</Button>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Paper elevation={3}>
          <TableContainer sx={{ maxHeight: 600 }}>
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Contrato ID</TableCell>
                  <TableCell>Días</TableCell>
                  <TableCell>Inicio</TableCell>
                  <TableCell>Fin</TableCell>
                  <TableCell>Pagadas</TableCell>
                  <TableCell>Observaciones</TableCell>
                  <TableCell align="right">Acciones</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {vacaciones.map((v) => (
                  <TableRow key={v.vacVacacionId}>
                    <TableCell>{v.vacVacacionId}</TableCell>
                    <TableCell>{v.conContratoId}</TableCell>
                    <TableCell>{v.vacDias}</TableCell>
                    <TableCell>{formatDate(v.vacFechaInicio)}</TableCell>
                    <TableCell>{formatDate(v.vacFechaFin)}</TableCell>
                    <TableCell>{v.vacPagadas === 'S' ? 'Sí' : 'No'}</TableCell>
                    <TableCell sx={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis' }}>{v.vacObservaciones || '-'}</TableCell>
                    <TableCell align="right">
                      <IconButton color="primary" onClick={() => handleOpenModal(v)}><EditIcon /></IconButton>
                      <IconButton color="error" onClick={() => handleOpenDeleteDialog(v.vacVacacionId!)}><DeleteIcon /></IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>

        <VacacionForm 
          open={isModalOpen} 
          onClose={handleCloseModal} 
          onSubmit={selectedVacacion ? handleUpdate : handleCreate} 
          initialData={selectedVacacion}
        />
        
        <Dialog open={isDeleteDialogOpen} onClose={handleCloseDeleteDialog}>
          <DialogTitle>Confirmar Eliminación</DialogTitle>
          <DialogContent><DialogContentText>¿Estás seguro de que quieres eliminar este registro de vacación? Esta acción no se puede deshacer.</DialogContentText></DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDeleteDialog}>Cancelar</Button>
            <Button onClick={handleDelete} color="error" variant="contained">Eliminar</Button>
          </DialogActions>
        </Dialog>
      </Container>
    </AppLayout>
  );
};

export default VacacionPage;
