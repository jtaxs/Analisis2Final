// components/PrestamoForm.tsx
import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { TextField, Button, Box, Dialog, DialogTitle, DialogContent, DialogActions, Grid, Select, MenuItem, FormControl, InputLabel } from '@mui/material';

interface Prestamo {
  prePrestamoId?: number;
  conContratoId: number;
  preFecha: string;
  preMonto: number;
  preTasaAnual: number;
  prePlazoMeses: number;
  preEstado: string;
  preObservaciones?: string;
}

interface PrestamoFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (values: Prestamo) => void;
  initialData?: Prestamo | null;
}

const validationSchema = Yup.object({
  conContratoId: Yup.number().required('El ID del contrato es requerido').integer('Debe ser un número entero'),
  preFecha: Yup.string().required('La fecha del préstamo es requerida'),
  preMonto: Yup.number().required('El monto es requerido').positive('Debe ser un número positivo'),
  preTasaAnual: Yup.number().min(0, 'La tasa no puede ser negativa').required('La tasa es requerida'),
  prePlazoMeses: Yup.number().required('El plazo es requerido').integer('Debe ser un número entero').min(1, 'El plazo mínimo es 1 mes'),
  preEstado: Yup.string().required('El estado es requerido'),
});

const PrestamoForm: React.FC<PrestamoFormProps> = ({ open, onClose, onSubmit, initialData }) => {
  const formik = useFormik({
    initialValues: {
      conContratoId: initialData?.conContratoId || 0,
      preFecha: initialData?.preFecha ? initialData.preFecha.substring(0, 10) : new Date().toISOString().substring(0, 10),
      preMonto: initialData?.preMonto || 0,
      preTasaAnual: initialData?.preTasaAnual || 0,
      prePlazoMeses: initialData?.prePlazoMeses || 1,
      preEstado: initialData?.preEstado || 'ACTIVO',
      preObservaciones: initialData?.preObservaciones || '',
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
      <DialogTitle>{initialData ? 'Editar Préstamo' : 'Registrar Nuevo Préstamo'}</DialogTitle>
      <Box component="form" onSubmit={formik.handleSubmit}>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField fullWidth margin="dense" id="conContratoId" name="conContratoId" label="ID Contrato" type="number"
                value={formik.values.conContratoId} onChange={formik.handleChange} onBlur={formik.handleBlur}
                error={formik.touched.conContratoId && Boolean(formik.errors.conContratoId)} helperText={formik.touched.conContratoId && formik.errors.conContratoId} />
            </Grid>
            <Grid item xs={6}>
              <TextField fullWidth margin="dense" id="preFecha" name="preFecha" label="Fecha de Préstamo" type="date"
                InputLabelProps={{ shrink: true }} value={formik.values.preFecha} onChange={formik.handleChange} onBlur={formik.handleBlur}
                error={formik.touched.preFecha && Boolean(formik.errors.preFecha)} helperText={formik.touched.preFecha && formik.errors.preFecha} />
            </Grid>
            <Grid item xs={6}>
              <TextField fullWidth margin="dense" id="preMonto" name="preMonto" label="Monto" type="number"
                value={formik.values.preMonto} onChange={formik.handleChange} onBlur={formik.handleBlur}
                error={formik.touched.preMonto && Boolean(formik.errors.preMonto)} helperText={formik.touched.preMonto && formik.errors.preMonto} />
            </Grid>
            <Grid item xs={6}>
              <TextField fullWidth margin="dense" id="preTasaAnual" name="preTasaAnual" label="Tasa Anual (%)" type="number"
                value={formik.values.preTasaAnual} onChange={formik.handleChange} onBlur={formik.handleBlur}
                error={formik.touched.preTasaAnual && Boolean(formik.errors.preTasaAnual)} helperText={formik.touched.preTasaAnual && formik.errors.preTasaAnual} />
            </Grid>
            <Grid item xs={6}>
              <TextField fullWidth margin="dense" id="prePlazoMeses" name="prePlazoMeses" label="Plazo (Meses)" type="number"
                value={formik.values.prePlazoMeses} onChange={formik.handleChange} onBlur={formik.handleBlur}
                error={formik.touched.prePlazoMeses && Boolean(formik.errors.prePlazoMeses)} helperText={formik.touched.prePlazoMeses && formik.errors.prePlazoMeses} />
            </Grid>
            <Grid item xs={6}>
              <FormControl fullWidth margin="dense">
                <InputLabel id="preEstado-label">Estado</InputLabel>
                <Select labelId="preEstado-label" id="preEstado" name="preEstado" label="Estado" value={formik.values.preEstado} onChange={formik.handleChange}
                  error={formik.touched.preEstado && Boolean(formik.errors.preEstado)}>
                  <MenuItem value="ACTIVO">ACTIVO</MenuItem>
                  <MenuItem value="LIQUIDADO">LIQUIDADO</MenuItem>
                  <MenuItem value="ANULADO">ANULADO</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth margin="dense" id="preObservaciones" name="preObservaciones" label="Observaciones" multiline rows={2}
                value={formik.values.preObservaciones} onChange={formik.handleChange} onBlur={formik.handleBlur} />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} color="error">Cancelar</Button>
          <Button type="submit" variant="contained">Guardar Préstamo</Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default PrestamoForm;
