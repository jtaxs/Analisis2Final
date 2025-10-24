// components/AuditLogForm.tsx
import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { TextField, Button, Box, Dialog, DialogTitle, DialogContent, DialogActions, Grid, Typography } from '@mui/material';

// Interfaz para definir la estructura de los datos del Log
interface AuditLog {
  audLogId?: number;
  audFecha: string;
  audUsuario: string;
  audAccion: string;
  audTabla: string;
  audClave: string;
  audDetalle?: string;
}

interface AuditLogFormProps {
  open: boolean;
  onClose: () => void;
  // La función onSubmit solo sirve para cerrar el modal
  onSubmit: (values: AuditLog) => void; 
  initialData?: AuditLog | null;
}

// Validación mínima, aunque los campos estén deshabilitados
const validationSchema = Yup.object({
  audAccion: Yup.string().required(),
  audTabla: Yup.string().required(),
});

const AuditLogForm: React.FC<AuditLogFormProps> = ({ open, onClose, onSubmit, initialData }) => {
  const formik = useFormik({
    initialValues: {
      audFecha: initialData?.audFecha ? initialData.audFecha.substring(0, 10) : '',
      audUsuario: initialData?.audUsuario || '',
      audAccion: initialData?.audAccion || '',
      audTabla: initialData?.audTabla || '',
      audClave: initialData?.audClave || '',
      audDetalle: initialData?.audDetalle || '',
    },
    validationSchema: validationSchema,
    onSubmit: () => {
      // Al enviar (o hacer clic en Cerrar), simplemente cerramos
      onClose();
    },
    enableReinitialize: true,
  });

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Typography variant="h6">Detalle del Registro de Auditoría #{initialData?.audLogId}</Typography>
      </DialogTitle>
      <Box component="form" onSubmit={formik.handleSubmit}>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField fullWidth margin="dense" label="Fecha" type="date" value={formik.values.audFecha} disabled={true} InputLabelProps={{ shrink: true }}/>
            </Grid>
            <Grid item xs={6}>
              <TextField fullWidth margin="dense" label="Usuario" value={formik.values.audUsuario || 'Sistema'} disabled={true} />
            </Grid>
            <Grid item xs={4}>
              <TextField fullWidth margin="dense" label="Acción" value={formik.values.audAccion} disabled={true} />
            </Grid>
            <Grid item xs={4}>
              <TextField fullWidth margin="dense" label="Tabla" value={formik.values.audTabla} disabled={true} />
            </Grid>
            <Grid item xs={4}>
              <TextField fullWidth margin="dense" label="Clave Afectada (ID)" value={formik.values.audClave} disabled={true} />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth margin="dense" label="Detalle (JSON)" multiline rows={5} value={formik.values.audDetalle} disabled={true} />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} variant="contained" color="primary">Cerrar</Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default AuditLogForm;