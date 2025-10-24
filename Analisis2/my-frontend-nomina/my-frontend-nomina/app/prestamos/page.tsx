// app/prestamos/page.tsx
"use client";
import React, { useState, useEffect } from 'react';
import { getPrestamos, createPrestamo, updatePrestamo, deletePrestamo } from '@/lib/services/prestamoService';
import AppLayout from '@/components/AppLayout';
import PrestamoForm from '@/components/PrestamoForm';
import {
  Typography, TableContainer, Table, TableHead, TableRow, TableCell, TableBody, Paper,
  CircularProgress, Alert, Box, Button, IconButton, Dialog, DialogTitle, DialogContent,
  DialogContentText, DialogActions, Container
} from '@mui/material';
import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';

interface Prestamo {
  prePrestamoId?: number;
  conContratoId: number;
  preFecha: string;
  preMonto: number;
  prePlazoMeses: number;
  preEstado: string;
  preTasaAnual: number;
  preObservaciones?: string;
}

const PrestamosPage: React.FC = () => {
  const [prestamos, setPrestamos] = useState<Prestamo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedPrestamo, setSelectedPrestamo] = useState<Prestamo | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState<boolean>(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  useEffect(() => {
    fetchPrestamos();
  }, []);

  const fetchPrestamos = async () => {
    try {
      setLoading(true);
      const data = await getPrestamos();
      setPrestamos(data);
    } catch (err) {
      setError('No se pudo cargar la lista de préstamos.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (data: Prestamo) => {
    try {
      await createPrestamo(data);
      fetchPrestamos();
    } catch (err: any) {
      const message = err.response?.data?.message || 'Error al crear el préstamo.';
      setError(message);
    }
  };

  const handleUpdate = async (data: Prestamo) => {
    if (selectedPrestamo?.prePrestamoId) {
      try {
        await updatePrestamo(selectedPrestamo.prePrestamoId, data);
        fetchPrestamos();
      } catch (err: any) {
        const message = err.response?.data?.message || 'Error al actualizar el préstamo.';
        setError(message);
      }
    }
  };

  const handleDelete = async () => {
    if (deleteId) {
      try {
        await deletePrestamo(deleteId);
        fetchPrestamos();
      } catch (err) {
        setError('Error al eliminar el préstamo.');
      } finally {
        setIsDeleteDialogOpen(false);
        setDeleteId(null);
      }
    }
  };

  const handleOpenModal = (prestamo?: Prestamo) => {
    setSelectedPrestamo(prestamo || null);
    setIsModalOpen(true);
    setError(null);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPrestamo(null);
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

  if (loading) return (<AppLayout><Box sx={{ textAlign: 'center', mt: 4 }}><CircularProgress /><Typography variant="body1">Cargando préstamos...</Typography></Box></AppLayout>);

  return (
    <AppLayout>
      <Container maxWidth="xl">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h4" component="h1">Registro de Préstamos</Typography>
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpenModal()}>Registrar Préstamo</Button>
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
                  <TableCell>Monto</TableCell>
                  <TableCell>Plazo (Meses)</TableCell>
                  <TableCell>Tasa Anual (%)</TableCell>
                  <TableCell>Estado</TableCell>
                  <TableCell align="right">Acciones</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {prestamos.map((p) => (
                  <TableRow key={p.prePrestamoId}>
                    <TableCell>{p.prePrestamoId}</TableCell>
                    <TableCell>{p.conContratoId}</TableCell>
                    <TableCell>{formatDate(p.preFecha)}</TableCell>
                    <TableCell>{currencyFormatter.format(p.preMonto)}</TableCell>
                    <TableCell>{p.prePlazoMeses}</TableCell>
                    <TableCell>{p.preTasaAnual}</TableCell>
                    <TableCell>{p.preEstado}</TableCell>
                    <TableCell align="right">
                      <IconButton color="primary" onClick={() => handleOpenModal(p)}><EditIcon /></IconButton>
                      <IconButton color="error" onClick={() => handleOpenDeleteDialog(p.prePrestamoId!)}><DeleteIcon /></IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>

        <PrestamoForm 
          open={isModalOpen} 
          onClose={handleCloseModal} 
          onSubmit={selectedPrestamo ? handleUpdate : handleCreate} 
          initialData={selectedPrestamo}
        />
        
        <Dialog open={isDeleteDialogOpen} onClose={handleCloseDeleteDialog}>
          <DialogTitle>Confirmar Eliminación</DialogTitle>
          <DialogContent><DialogContentText>¿Estás seguro de que quieres eliminar este préstamo? Esta acción no se puede deshacer.</DialogContentText></DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDeleteDialog}>Cancelar</Button>
            <Button onClick={handleDelete} color="error" variant="contained">Eliminar</Button>
          </DialogActions>
        </Dialog>
      </Container>
    </AppLayout>
  );
};

export default PrestamosPage;
