"use client";
import React, { useState, useEffect } from 'react';

// Asumimos que el servicio ya existe en esta ruta con todas las funciones necesarias
import { getNominas, createNomina, updateNomina, deleteNomina, generateNominaPdf, generateNominaXml } from '@/lib/services/nominaService';

// Asumimos que tienes estos componentes personalizados para el layout y los formularios
import AppLayout from '@/components/AppLayout';
import NominaForm from '@/components/NominaForm';

// Importaciones de componentes y íconos de Material-UI para construir la UI
import { 
    Typography, 
    TableContainer, 
    Table, 
    TableHead, 
    TableRow, 
    TableCell, 
    TableBody, 
    Paper, 
    CircularProgress, 
    Alert, 
    Box, 
    Button, 
    IconButton, 
    Dialog, 
    DialogTitle, 
    DialogContent, 
    DialogContentText, 
    DialogActions, 
    Menu, 
    MenuItem, 
    Chip 
} from '@mui/material';
import { 
    Add as AddIcon, 
    Edit as EditIcon, 
    Delete as DeleteIcon, 
    PictureAsPdf as PdfIcon, 
    Code as XmlIcon, 
    MoreVert as MoreVertIcon 
} from '@mui/icons-material';

// Interfaz para dar un tipado estricto a los objetos de nómina
interface Nomina {
  nomNominaId?: number;
  pnoPeriodoId: number;
  nomFechaCalculo: string;
  nomDescripcion: string;
  nomEstado: string;
}

// Función para asignar un color a cada estado, mejorando la legibilidad de la tabla
const getStatusChipColor = (status: string): 'default' | 'info' | 'success' | 'error' => {
  switch (status) {
    case 'GENERADA': return 'default';
    case 'APROBADA': return 'info';
    case 'PAGADA': return 'success';
    case 'ANULADA': return 'error';
    default: return 'default';
  }
};

const NominaPage: React.FC = () => {
  // --- ESTADOS DEL COMPONENTE ---
  const [nominas, setNominas] = useState<Nomina[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedNomina, setSelectedNomina] = useState<Nomina | null>(null);
  
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState<boolean>(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  // Estados para controlar el menú de cambio de estado
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [currentNominaForMenu, setCurrentNominaForMenu] = useState<Nomina | null>(null);
  
  useEffect(() => {
    fetchNominas();
  }, []);

  // --- LÓGICA DE DATOS (FETCHING Y CRUD) ---

  // Proceso de Consulta y Reportería: Obtiene y muestra los datos.
  const fetchNominas = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getNominas();
      setNominas(data);
    } catch (err) {
      setError('No se pudo cargar la lista de nóminas.');
    } finally {
      setLoading(false);
    }
  };

  // Proceso de Generación de la Nómina: Crea un nuevo registro.
  const handleCreate = async (data: Nomina) => {
    try {
      await createNomina(data);
      handleCloseModal();
      fetchNominas(); 
    } catch (err) {
      setError('Error al crear la nómina.');
    }
  };

  const handleUpdate = async (data: Nomina) => {
    const id = currentNominaForMenu?.nomNominaId || selectedNomina?.nomNominaId;
    if (id) {
      try {
        await updateNomina(id, data);
        handleCloseModal();
        fetchNominas(); 
      } catch (err) {
        setError('Error al actualizar la nómina.');
      }
    }
  };

  const handleDelete = async () => {
    if (deleteId) {
      try {
        await deleteNomina(deleteId);
        fetchNominas(); 
      } catch (err) {
        setError('Error al eliminar la nómina.');
      } finally {
        handleCloseDeleteDialog();
      }
    }
  };

  // Proceso de Reportería: Genera archivos PDF y XML.
  const handleGenerateFile = async (id: number, format: 'pdf' | 'xml') => {
    try {
      setError(null);
      const fileBlob = format === 'pdf' 
        ? await generateNominaPdf(id)
        : await generateNominaXml(id);
      
      const url = window.URL.createObjectURL(fileBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `nomina-${id}.${format}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError(`Error al generar el archivo ${format.toUpperCase()}.`);
    }
  };

  // --- MANEJADORES DE LA INTERFAZ DE USUARIO ---
  const handleOpenModal = (nomina?: Nomina) => {
    setSelectedNomina(nomina || null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedNomina(null);
  };

  const handleOpenDeleteDialog = (id: number) => {
    setDeleteId(id);
    setIsDeleteDialogOpen(true);
  };

  const handleCloseDeleteDialog = () => {
    setIsDeleteDialogOpen(false);
    setDeleteId(null);
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, nomina: Nomina) => {
    setAnchorEl(event.currentTarget);
    setCurrentNominaForMenu(nomina);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setCurrentNominaForMenu(null);
  };

  // Procesos de Aprobación, Pago y Anulación: Actualiza el estado.
  const handleChangeStatus = (newStatus: string) => {
    if (currentNominaForMenu) {
      const updatedNomina = { ...currentNominaForMenu, nomEstado: newStatus };
      handleUpdate(updatedNomina);
    }
    handleMenuClose();
  };

  // --- RENDERIZADO DEL COMPONENTE ---
  if (loading) {
    return (
        <AppLayout>
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
                <CircularProgress />
            </Box>
        </AppLayout>
    );
  }

  if (error) {
    return (
        <AppLayout>
            <Box sx={{ mt: 4 }}><Alert severity="error">{error}</Alert></Box>
        </AppLayout>
    );
  }

  return (
    <AppLayout>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h4" component="h1">Gestión de Nóminas</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpenModal()}>
          Generar Nómina
        </Button>
      </Box>

      <Paper elevation={3}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Período</TableCell>
                <TableCell>Fecha Cálculo</TableCell>
                <TableCell>Descripción</TableCell>
                <TableCell>Estado</TableCell>
                <TableCell align="right">Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {nominas.map((nom) => (
                <TableRow key={nom.nomNominaId} hover>
                  <TableCell>{nom.nomNominaId}</TableCell>
                  <TableCell>{nom.pnoPeriodoId}</TableCell>
                  <TableCell>{new Date(nom.nomFechaCalculo).toLocaleDateString()}</TableCell>
                  <TableCell>{nom.nomDescripcion}</TableCell>
                  <TableCell>
                    <Chip label={nom.nomEstado} color={getStatusChipColor(nom.nomEstado)} size="small" />
                  </TableCell>
                  <TableCell align="right">
                    <IconButton color="secondary" onClick={() => handleGenerateFile(nom.nomNominaId!, 'pdf')} title="Generar PDF"><PdfIcon /></IconButton>
                    <IconButton style={{color: '#6c757d'}} onClick={() => handleGenerateFile(nom.nomNominaId!, 'xml')} title="Generar XML"><XmlIcon /></IconButton>
                    <IconButton color="primary" onClick={() => handleOpenModal(nom)} title="Editar"><EditIcon /></IconButton>
                    <IconButton color="error" onClick={() => handleOpenDeleteDialog(nom.nomNominaId!)} title="Eliminar"><DeleteIcon /></IconButton>
                    <IconButton onClick={(e) => handleMenuOpen(e, nom)} title="Cambiar Estado"><MoreVertIcon /></IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
      
      {isModalOpen && (
        <NominaForm open={isModalOpen} onClose={handleCloseModal} onSubmit={selectedNomina ? handleUpdate : handleCreate} initialData={selectedNomina} />
      )}

      <Dialog open={isDeleteDialogOpen} onClose={handleCloseDeleteDialog}>
        <DialogTitle>Confirmar Eliminación</DialogTitle>
        <DialogContent><DialogContentText>¿Estás seguro de que quieres eliminar esta nómina?</DialogContentText></DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDeleteDialog}>Cancelar</Button>
          <Button onClick={handleDelete} color="error" variant="contained">Eliminar</Button>
        </DialogActions>
      </Dialog>

      {/* Menú contextual para el ciclo de vida de la nómina */}
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
        <MenuItem onClick={() => handleChangeStatus('APROBADA')} disabled={currentNominaForMenu?.nomEstado !== 'GENERADA'}>✅ Aprobar Nómina</MenuItem>
        <MenuItem onClick={() => handleChangeStatus('PAGADA')} disabled={currentNominaForMenu?.nomEstado !== 'APROBADA'}>💵 Marcar como Pagada</MenuItem>
        <MenuItem onClick={() => handleChangeStatus('ANULADA')} disabled={currentNominaForMenu?.nomEstado === 'PAGADA'}>❌ Anular Nómina</MenuItem>
      </Menu>
    </AppLayout>
  );
};

export default NominaPage;

