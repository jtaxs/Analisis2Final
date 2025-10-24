// components/VacacionForm.tsx
import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { TextField, Button, Box, Dialog, DialogTitle, DialogContent, DialogActions, Grid, Select, MenuItem, FormControl, InputLabel } from '@mui/material';

interface Vacacion {
  vacVacacionId?: number;
  conContratoId: number;
  vacFechaInicio: string;
  vacFechaFin: string;
  vacDias: number;
  vacPagadas: string;
  vacObservaciones?: string;
}

interface VacacionFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (values: Vacacion) => void;
  initialData?: Vacacion | null;
}

const validationSchema = Yup.object({
  conContratoId: Yup.number().required('El ID del contrato es requerido').integer('Debe ser un número entero'),
  vacFechaInicio: Yup.string().required('La fecha de inicio es requerida'),
  vacFechaFin: Yup.string().required('La fecha de fin es requerida'),
  vacDias: Yup.number().required('El número de días es requerido').positive('Debe ser un número positivo'),
  vacPagadas: Yup.string().required('Debe indicar si fue pagada'),
});

const VacacionForm: React.FC<VacacionFormProps> = ({ open, onClose, onSubmit, initialData }) => {
  const formik = useFormik({
    initialValues: {
      conContratoId: initialData?.conContratoId || 0,
      vacFechaInicio: initialData?.vacFechaInicio ? initialData.vacFechaInicio.substring(0, 10) : '',
      vacFechaFin: initialData?.vacFechaFin ? initialData.vacFechaFin.substring(0, 10) : '',
      vacDias: initialData?.vacDias || 0,
      vacPagadas: initialData?.vacPagadas || 'S',
      vacObservaciones: initialData?.vacObservaciones || '',
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      onSubmit(values);
      onClose();
    },
    enableReinitialize: true,
  });

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{initialData ? 'Editar Registro de Vacaciones' : 'Registrar Vacaciones'}</DialogTitle>
      <Box component="form" onSubmit={formik.handleSubmit}>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField fullWidth margin="dense" id="conContratoId" name="conContratoId" label="ID Contrato" type="number"
                value={formik.values.conContratoId} onChange={formik.handleChange} onBlur={formik.handleBlur}
                error={formik.touched.conContratoId && Boolean(formik.errors.conContratoId)} helperText={formik.touched.conContratoId && formik.errors.conContratoId} />
            </Grid>
            <Grid item xs={6}>
              <TextField fullWidth margin="dense" id="vacFechaInicio" name="vacFechaInicio" label="Fecha de Inicio" type="date"
                InputLabelProps={{ shrink: true }} value={formik.values.vacFechaInicio} onChange={formik.handleChange} onBlur={formik.handleBlur}
                error={formik.touched.vacFechaInicio && Boolean(formik.errors.vacFechaInicio)} helperText={formik.touched.vacFechaInicio && formik.errors.vacFechaInicio} />
            </Grid>
            <Grid item xs={6}>
              <TextField fullWidth margin="dense" id="vacFechaFin" name="vacFechaFin" label="Fecha de Fin" type="date"
                InputLabelProps={{ shrink: true }} value={formik.values.vacFechaFin} onChange={formik.handleChange} onBlur={formik.handleBlur}
                error={formik.touched.vacFechaFin && Boolean(formik.errors.vacFechaFin)} helperText={formik.touched.vacFechaFin && formik.errors.vacFechaFin} />
            </Grid>
            <Grid item xs={6}>
              <TextField fullWidth margin="dense" id="vacDias" name="vacDias" label="Días Solicitados" type="number"
                value={formik.values.vacDias} onChange={formik.handleChange} onBlur={formik.handleBlur}
                error={formik.touched.vacDias && Boolean(formik.errors.vacDias)} helperText={formik.touched.vacDias && formik.errors.vacDias} />
            </Grid>
            <Grid item xs={6}>
              <FormControl fullWidth margin="dense">
                <InputLabel id="vacPagadas-label">¿Pagadas?</InputLabel>
                <Select labelId="vacPagadas-label" id="vacPagadas" name="vacPagadas" label="¿Pagadas?" value={formik.values.vacPagadas} onChange={formik.handleChange}
                  error={formik.touched.vacPagadas && Boolean(formik.errors.vacPagadas)}>
                  <MenuItem value="S">Sí</MenuItem>
                  <MenuItem value="N">No</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth margin="dense" id="vacObservaciones" name="vacObservaciones" label="Observaciones" multiline rows={2}
                value={formik.values.vacObservaciones} onChange={formik.handleChange} onBlur={formik.handleBlur} />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} color="error">Cancelar</Button>
          <Button type="submit" variant="contained">Guardar Registro</Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default VacacionForm;
