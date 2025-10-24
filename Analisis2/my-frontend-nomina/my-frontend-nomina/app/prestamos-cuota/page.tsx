// app/prestamos-cuota/page.tsx
"use client";
import React, { useState, useEffect } from 'react';
import { getPrestamosCuota, createPrestamoCuota, updatePrestamoCuota, deletePrestamoCuota } from '@/lib/services/prestamoCuotaService';
import AppLayout from '@/components/AppLayout';
import PrestamoCuotaForm from '@/components/PrestamoCuotaForm';
import {
  Typography, TableContainer, Table, TableHead, TableRow, TableCell, TableBody, Paper,
  CircularProgress, Alert, Box, Button, IconButton, Dialog, DialogTitle, DialogContent,
  DialogContentText, DialogActions, Container, Chip
} from '@mui/material';
import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';

interface PrestamoCuota {
  prcCuotaId?: number;
  prePrestamoId: number;
  prcNumero: number;
  prcFechaPactada: string;
  prcMontoTotal: number;
  prcMontoCapital: number;
  prcMontoInteres: number;
  prcPagada: string;
  prcFechaPago?: string;
}

const PrestamoCuotaPage: React.FC = () => {
  const [cuotas, setCuotas] = useState<PrestamoCuota[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedCuota, setSelectedCuota] = useState<PrestamoCuota | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState<boolean>(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  useEffect(() => {
    fetchCuotas();
  }, []);

  const fetchCuotas = async () => {
    try {
      setLoading(true);
      const data = await getPrestamosCuota();
      setCuotas(data);
    } catch (err) {
      setError('No se pudo cargar la lista de cuotas de préstamo.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (data: PrestamoCuota) => {
    try {
      await createPrestamoCuota(data);
      fetchCuotas();
    } catch (err: any) {
      const message = err.response?.data?.message || 'Error al crear la cuota.';
      setError(message);
    }
  };

  const handleUpdate = async (data: PrestamoCuota) => {
    if (selectedCuota?.prcCuotaId) {
      try {
        await updatePrestamoCuota(selectedCuota.prcCuotaId, data);
        fetchCuotas();
      } catch (err: any) {
        const message = err.response?.data?.message || 'Error al actualizar la cuota.';
        setError(message);
      }
    }
  };

  const handleDelete = async () => {
    if (deleteId) {
      try {
        await deletePrestamoCuota(deleteId);
        fetchCuotas();
      } catch (err) {
        setError('Error al eliminar la cuota.');
      } finally {
        setIsDeleteDialogOpen(false);
        setDeleteId(null);
      }
    }
  };

  const handleOpenModal = (cuota?: PrestamoCuota) => {
    setSelectedCuota(cuota || null);
    setIsModalOpen(true);
    setError(null);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCuota(null);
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
  
  const currencyFormatter = new Intl.NumberFormat('es-GT', {
    style: 'currency',
    currency: 'GTQ',
  });

  if (loading) return (<AppLayout><Box sx={{ textAlign: 'center', mt: 4 }}><CircularProgress /><Typography variant="body1">Cargando cuotas...</Typography></Box></AppLayout>);

  return (
    <AppLayout>
      <Container maxWidth="xl">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h4" component="h1">Cuotas de Préstamo</Typography>
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpenModal()}>Registrar Cuota</Button>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Paper elevation={3}>
          <TableContainer sx={{ maxHeight: 600 }}>
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell>ID Cuota</TableCell>
                  <TableCell>ID Préstamo</TableCell>
                  <TableCell>No. Cuota</TableCell>
                  <TableCell>Fecha Pactada</TableCell>
                  <TableCell align="right">Total</TableCell>
                  <TableCell align="right">Capital</TableCell>
                  <TableCell align="right">Interés</TableCell>
                  <TableCell>Estado</TableCell>
                  <TableCell>Fecha Pago</TableCell>
                  <TableCell align="right">Acciones</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {cuotas.map((c) => (
                  <TableRow key={c.prcCuotaId}>
                    <TableCell>{c.prcCuotaId}</TableCell>
                    <TableCell>{c.prePrestamoId}</TableCell>
                    <TableCell>{c.prcNumero}</TableCell>
                    <TableCell>{formatDate(c.prcFechaPactada)}</TableCell>
                    <TableCell align="right">{currencyFormatter.format(c.prcMontoTotal)}</TableCell>
                    <TableCell align="right">{currencyFormatter.format(c.prcMontoCapital)}</TableCell>
                    <TableCell align="right">{currencyFormatter.format(c.prcMontoInteres)}</TableCell>
                    <TableCell>
                      <Chip 
                        label={c.prcPagada === 'S' ? 'Pagada' : 'Pendiente'} 
                        color={c.prcPagada === 'S' ? 'success' : 'warning'} 
                        size="small"
                      />
                    </TableCell>
                    <TableCell>{c.prcFechaPago ? formatDate(c.prcFechaPago) : '-'}</TableCell>
                    <TableCell align="right">
                      <IconButton color="primary" onClick={() => handleOpenModal(c)}><EditIcon /></IconButton>
                      <IconButton color="error" onClick={() => handleOpenDeleteDialog(c.prcCuotaId!)}><DeleteIcon /></IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>

        <PrestamoCuotaForm 
          open={isModalOpen} 
          onClose={handleCloseModal} 
          onSubmit={selectedCuota ? handleUpdate : handleCreate} 
          initialData={selectedCuota}
        />
        
        <Dialog open={isDeleteDialogOpen} onClose={handleCloseDeleteDialog}>
          <DialogTitle>Confirmar Eliminación</DialogTitle>
          <DialogContent><DialogContentText>¿Estás seguro de que quieres eliminar esta cuota? Esta acción no se puede deshacer.</DialogContentText></DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDeleteDialog}>Cancelar</Button>
            <Button onClick={handleDelete} color="error" variant="contained">Eliminar</Button>
          </DialogActions>
        </Dialog>
      </Container>
    </AppLayout>
  );
};

export default PrestamoCuotaPage;
