// components/AusenciaForm.tsx
import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { TextField, Button, Box, Dialog, DialogTitle, DialogContent, DialogActions, Select, MenuItem, FormControl, InputLabel, Grid } from '@mui/material';

interface Ausencia {
  ausAusenciaId?: number;
  conContratoId: number;
  ausFechaInicio: string;
  ausFechaFin: string;
  ausTipo: string;
  ausRemunerada: string;
  ausObservaciones?: string;
}

interface AusenciaFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (values: Ausencia) => void;
  initialData?: Ausencia | null;
}

const validationSchema = Yup.object({
  conContratoId: Yup.number().required('El ID del contrato es requerido').integer('Debe ser un número entero'),
  ausFechaInicio: Yup.string().required('La fecha de inicio es requerida'),
  ausFechaFin: Yup.string().required('La fecha de fin es requerida'),
  ausTipo: Yup.string().required('El tipo de ausencia es requerido'),
  ausRemunerada: Yup.string().required('Debe indicar si es remunerada'),
});

const TIPO_AUSENCIA_OPCIONES = [
    'ENFERMEDAD', 'INJUSTIFICADA', 'PERMISO', 'LICENCIA', 'MATERNIDAD'
];

const AusenciaForm: React.FC<AusenciaFormProps> = ({ open, onClose, onSubmit, initialData }) => {
  const formik = useFormik({
    initialValues: {
      conContratoId: initialData?.conContratoId || 0,
      ausFechaInicio: initialData?.ausFechaInicio ? initialData.ausFechaInicio.substring(0, 10) : '', // Formato YYYY-MM-DD
      ausFechaFin: initialData?.ausFechaFin ? initialData.ausFechaFin.substring(0, 10) : '',
      ausTipo: initialData?.ausTipo || 'INJUSTIFICADA',
      ausRemunerada: initialData?.ausRemunerada || 'N',
      ausObservaciones: initialData?.ausObservaciones || '',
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
      <DialogTitle>{initialData ? 'Editar Ausencia' : 'Registrar Nueva Ausencia'}</DialogTitle>
      <Box component="form" onSubmit={formik.handleSubmit}>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField fullWidth margin="dense" id="conContratoId" name="conContratoId" label="ID Contrato" type="number"
                value={formik.values.conContratoId} onChange={formik.handleChange} onBlur={formik.handleBlur}
                error={formik.touched.conContratoId && Boolean(formik.errors.conContratoId)} helperText={formik.touched.conContratoId && formik.errors.conContratoId} />
            </Grid>
            <Grid item xs={6}>
              <TextField fullWidth margin="dense" id="ausFechaInicio" name="ausFechaInicio" label="Fecha de Inicio" type="date"
                InputLabelProps={{ shrink: true }} value={formik.values.ausFechaInicio} onChange={formik.handleChange} onBlur={formik.handleBlur}
                error={formik.touched.ausFechaInicio && Boolean(formik.errors.ausFechaInicio)} helperText={formik.touched.ausFechaInicio && formik.errors.ausFechaInicio} />
            </Grid>
            <Grid item xs={6}>
              <TextField fullWidth margin="dense" id="ausFechaFin" name="ausFechaFin" label="Fecha de Fin" type="date"
                InputLabelProps={{ shrink: true }} value={formik.values.ausFechaFin} onChange={formik.handleChange} onBlur={formik.handleBlur}
                error={formik.touched.ausFechaFin && Boolean(formik.errors.ausFechaFin)} helperText={formik.touched.ausFechaFin && formik.errors.ausFechaFin} />
            </Grid>
            <Grid item xs={6}>
              <FormControl fullWidth margin="dense">
                <InputLabel id="ausTipo-label">Tipo de Ausencia</InputLabel>
                <Select labelId="ausTipo-label" id="ausTipo" name="ausTipo" label="Tipo de Ausencia" value={formik.values.ausTipo} onChange={formik.handleChange}
                  error={formik.touched.ausTipo && Boolean(formik.errors.ausTipo)}>
                  {TIPO_AUSENCIA_OPCIONES.map(tipo => (
                    <MenuItem key={tipo} value={tipo}>{tipo}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={6}>
              <FormControl fullWidth margin="dense">
                <InputLabel id="ausRemunerada-label">Remunerada</InputLabel>
                <Select labelId="ausRemunerada-label" id="ausRemunerada" name="ausRemunerada" label="Remunerada" value={formik.values.ausRemunerada} onChange={formik.handleChange}
                  error={formik.touched.ausRemunerada && Boolean(formik.errors.ausRemunerada)}>
                  <MenuItem value="S">Sí (Pagada)</MenuItem>
                  <MenuItem value="N">No (Sin Descuento)</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth margin="dense" id="ausObservaciones" name="ausObservaciones" label="Observaciones" multiline rows={2}
                value={formik.values.ausObservaciones} onChange={formik.handleChange} onBlur={formik.handleBlur} />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} color="error">Cancelar</Button>
          <Button type="submit" variant="contained">Guardar Ausencia</Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default AusenciaForm;
