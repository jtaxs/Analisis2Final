// app/ausencias/page.tsx
"use client";
import React, { useState, useEffect } from 'react';
import { getAusencias, createAusencia, updateAusencia, deleteAusencia } from '@/lib/services/ausenciaService';
import AppLayout from '@/components/AppLayout';
import AusenciaForm from '@/components/AusenciaForm';
import {
  Container, // <-- Agregado aquí
  Typography, TableContainer, Table, TableHead, TableRow, TableCell, TableBody, Paper,
  CircularProgress, Alert, Box, Button, IconButton, Dialog, DialogTitle, DialogContent,
  DialogContentText, DialogActions
} from '@mui/material';
import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';

interface Ausencia {
  ausAusenciaId?: number;
  conContratoId: number;
  ausFechaInicio: string;
  ausFechaFin: string;
  ausTipo: string;
  ausRemunerada: string;
  ausObservaciones?: string;
  // Propiedad de relación para mostrar nombre en la tabla (no se envía)
  contrato: {
    contratoId: number;
    empleado: { nombreCompleto: string };
  };
}

const AusenciaPage: React.FC = () => {
  const [ausencias, setAusencias] = useState<Ausencia[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedAusencia, setSelectedAusencia] = useState<Ausencia | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState<boolean>(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  useEffect(() => {
    fetchAusencias();
  }, []);

  const fetchAusencias = async () => {
    try {
      setLoading(true);
      const data = await getAusencias();
      setAusencias(data);
    } catch (err) {
      // Manejamos el error de conflicto (traslape) de forma genérica aquí
      setError('No se pudo cargar la lista de ausencias. Revise la consola para detalles del error.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (data: Ausencia) => {
    try {
      // El backend maneja la validación de traslape (P8)
      await createAusencia(data);
      fetchAusencias();
    } catch (err: any) {
      // Captura el mensaje de conflicto o error de la API
      const message = err.response?.data?.message || 'Error al crear la ausencia. Verifique las fechas y el contrato.';
      setError(message);
    }
  };

  const handleUpdate = async (data: Ausencia) => {
    if (selectedAusencia?.ausAusenciaId) {
      try {
        await updateAusencia(selectedAusencia.ausAusenciaId, data);
        fetchAusencias();
      } catch (err: any) {
        const message = err.response?.data?.message || 'Error al actualizar la ausencia.';
        setError(message);
      }
    }
  };

  const handleDelete = async () => {
    if (deleteId) {
      try {
        await deleteAusencia(deleteId);
        fetchAusencias();
      } catch (err) {
        setError('Error al eliminar la ausencia.');
      } finally {
        setIsDeleteDialogOpen(false);
        setDeleteId(null);
      }
    }
  };

  const handleOpenModal = (ausencia?: Ausencia) => {
    setSelectedAusencia(ausencia || null);
    setIsModalOpen(true);
    setError(null);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedAusencia(null);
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

  if (loading) return (<AppLayout><Box sx={{ textAlign: 'center', mt: 4 }}><CircularProgress /><Typography variant="body1">Cargando ausencias...</Typography></Box></AppLayout>);

  return (
    <AppLayout>
      <Container maxWidth="xl">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h4" component="h1">Registro de Ausencias</Typography>
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpenModal()}>Registrar Ausencia</Button>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Paper elevation={3}>
          <TableContainer sx={{ maxHeight: 600 }}>
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Contrato</TableCell>
                  <TableCell>Tipo</TableCell>
                  <TableCell>Inicio</TableCell>
                  <TableCell>Fin</TableCell>
                  <TableCell>Remunerada</TableCell>
                  <TableCell>Observaciones</TableCell>
                  <TableCell align="right">Acciones</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {ausencias.map((a) => (
                  <TableRow key={a.ausAusenciaId}>
                    <TableCell>{a.ausAusenciaId}</TableCell>
                    <TableCell>{a.conContratoId}</TableCell>
                    <TableCell>{a.ausTipo}</TableCell>
                    <TableCell>{formatDate(a.ausFechaInicio)}</TableCell>
                    <TableCell>{formatDate(a.ausFechaFin)}</TableCell>
                    <TableCell>{a.ausRemunerada === 'S' ? 'Sí' : 'No'}</TableCell>
                    <TableCell sx={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis' }}>{a.ausObservaciones || '-'}</TableCell>
                    <TableCell align="right">
                      <IconButton color="primary" onClick={() => handleOpenModal(a)}><EditIcon /></IconButton>
                      <IconButton color="error" onClick={() => handleOpenDeleteDialog(a.ausAusenciaId!)}><DeleteIcon /></IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>

        <AusenciaForm 
          open={isModalOpen} 
          onClose={handleCloseModal} 
          onSubmit={selectedAusencia ? handleUpdate : handleCreate} 
          initialData={selectedAusencia}
        />
        
        <Dialog open={isDeleteDialogOpen} onClose={handleCloseDeleteDialog}>
          <DialogTitle>Confirmar Eliminación</DialogTitle>
          <DialogContent><DialogContentText>¿Estás seguro de que quieres eliminar esta ausencia? Esta acción no se puede deshacer.</DialogContentText></DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDeleteDialog}>Cancelar</Button>
            <Button onClick={handleDelete} color="error" variant="contained">Eliminar</Button>
          </DialogActions>
        </Dialog>
      </Container>
    </AppLayout>
  );
};

export default AusenciaPage;
