// app/liquidaciones/page.tsx
"use client";
import React, { useState, useEffect } from 'react';
import { getLiquidaciones, createLiquidacion, updateLiquidacion, deleteLiquidacion } from '@/lib/services/liquidacionService';
import AppLayout from '@/components/AppLayout';
import LiquidacionForm from '@/components/LiquidacionForm';
import {
  Typography, TableContainer, Table, TableHead, TableRow, TableCell, TableBody, Paper,
  CircularProgress, Alert, Box, Button, IconButton, Dialog, DialogTitle, DialogContent,
  DialogContentText, DialogActions, Container, Chip
} from '@mui/material';
import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';

interface Liquidacion {
  liqLiqId?: number;
  conContratoId: number;
  liqFecha: string;
  liqMotivo: string;
  liqVacaciones: number;
  liqIndemnizacion: number;
  liqBonosPendientes: number;
  liqOtros: number;
  liqDeducciones: number;
  liqTotal: number;
  liqDetalle?: string;
}

const LiquidacionPage: React.FC = () => {
  const [liquidaciones, setLiquidaciones] = useState<Liquidacion[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedLiquidacion, setSelectedLiquidacion] = useState<Liquidacion | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState<boolean>(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  useEffect(() => {
    fetchLiquidaciones();
  }, []);

  const fetchLiquidaciones = async () => {
    try {
      setLoading(true);
      const data = await getLiquidaciones();
      setLiquidaciones(data);
    } catch (err) {
      setError('No se pudo cargar la lista de liquidaciones.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (data: Liquidacion) => {
    try {
      await createLiquidacion(data);
      fetchLiquidaciones();
    } catch (err: any) {
      const message = err.response?.data?.message || 'Error al crear la liquidación.';
      setError(message);
    }
  };

  const handleUpdate = async (data: Liquidacion) => {
    if (selectedLiquidacion?.liqLiqId) {
      try {
        await updateLiquidacion(selectedLiquidacion.liqLiqId, data);
        fetchLiquidaciones();
      } catch (err: any) {
        const message = err.response?.data?.message || 'Error al actualizar la liquidación.';
        setError(message);
      }
    }
  };

  const handleDelete = async () => {
    if (deleteId) {
      try {
        await deleteLiquidacion(deleteId);
        fetchLiquidaciones();
      } catch (err) {
        setError('Error al eliminar la liquidación.');
      } finally {
        setIsDeleteDialogOpen(false);
        setDeleteId(null);
      }
    }
  };

  const handleOpenModal = (liquidacion?: Liquidacion) => {
    setSelectedLiquidacion(liquidacion || null);
    setIsModalOpen(true);
    setError(null);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedLiquidacion(null);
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

  if (loading) return (<AppLayout><Box sx={{ textAlign: 'center', mt: 4 }}><CircularProgress /><Typography variant="body1">Cargando liquidaciones...</Typography></Box></AppLayout>);

  return (
    <AppLayout>
      <Container maxWidth="xl">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h4" component="h1">Registro de Liquidaciones</Typography>
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpenModal()}>Registrar Liquidación</Button>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Paper elevation={3}>
          <TableContainer sx={{ maxHeight: 600 }}>
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Contrato ID</TableCell>
                  <TableCell>Fecha</TableCell>
                  <TableCell>Motivo</TableCell>
                  <TableCell align="right">Vacaciones</TableCell>
                  <TableCell align="right">Indemnización</TableCell>
                  <TableCell align="right">Total a Pagar</TableCell>
                  <TableCell align="right">Acciones</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {liquidaciones.map((liq) => (
                  <TableRow key={liq.liqLiqId}>
                    <TableCell>{liq.liqLiqId}</TableCell>
                    <TableCell>{liq.conContratoId}</TableCell>
                    <TableCell>{formatDate(liq.liqFecha)}</TableCell>
                    <TableCell>{liq.liqMotivo}</TableCell>
                    <TableCell align="right">{currencyFormatter.format(liq.liqVacaciones)}</TableCell>
                    <TableCell align="right">{currencyFormatter.format(liq.liqIndemnizacion)}</TableCell>
                    <TableCell align="right">
                      <Chip 
                        label={currencyFormatter.format(liq.liqTotal)} 
                        color={liq.liqTotal > 0 ? 'success' : 'error'} 
                        size="small"
                      />
                    </TableCell>
                    <TableCell align="right">
                      <IconButton color="primary" onClick={() => handleOpenModal(liq)}><EditIcon /></IconButton>
                      <IconButton color="error" onClick={() => handleOpenDeleteDialog(liq.liqLiqId!)}><DeleteIcon /></IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>

        <LiquidacionForm 
          open={isModalOpen} 
          onClose={handleCloseModal} 
          onSubmit={selectedLiquidacion ? handleUpdate : handleCreate} 
          initialData={selectedLiquidacion}
        />
        
        <Dialog open={isDeleteDialogOpen} onClose={handleCloseDeleteDialog}>
          <DialogTitle>Confirmar Eliminación</DialogTitle>
          <DialogContent><DialogContentText>¿Estás seguro de que quieres eliminar esta liquidación? Esta acción no se puede deshacer.</DialogContentText></DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDeleteDialog}>Cancelar</Button>
            <Button onClick={handleDelete} color="error" variant="contained">Eliminar</Button>
          </DialogActions>
        </Dialog>
      </Container>
    </AppLayout>
  );
};

export default LiquidacionPage;
