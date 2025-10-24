// components/LiquidacionForm.tsx
import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
// components/LiquidacionForm.tsx (Corregido)
import { 
  TextField, 
  Button, 
  Box, 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  Grid, 
  Select, 
  MenuItem, 
  FormControl, 
  InputLabel, 
  Typography // <-- AGREGADO AQUÍ
} from '@mui/material';
// ... el resto del código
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

interface LiquidacionFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (values: Liquidacion) => void;
  initialData?: Liquidacion | null;
}

const validationSchema = Yup.object({
  conContratoId: Yup.number().required('El ID del contrato es requerido').integer('Debe ser un número entero'),
  liqFecha: Yup.string().required('La fecha es requerida'),
  liqMotivo: Yup.string().required('El motivo es requerido'),
  liqVacaciones: Yup.number().min(0, 'Debe ser positivo o cero').required('Campo requerido'),
  liqIndemnizacion: Yup.number().min(0, 'Debe ser positivo o cero').required('Campo requerido'),
  liqBonosPendientes: Yup.number().min(0, 'Debe ser positivo o cero').required('Campo requerido'),
  liqOtros: Yup.number().min(0, 'Debe ser positivo o cero').required('Campo requerido'),
  liqDeducciones: Yup.number().min(0, 'Debe ser positivo o cero').required('Campo requerido'),
  liqTotal: Yup.number().positive('El total debe ser un monto positivo').required('El total es requerido'),
});

const MOTIVOS_OPCIONES = [
  'RENUNCIA', 'DESPIDO_JUSTIFICADO', 'DESPIDO_INJUSTIFICADO', 'FIN_DE_CONTRATO', 'JUBILACION'
];

const LiquidacionForm: React.FC<LiquidacionFormProps> = ({ open, onClose, onSubmit, initialData }) => {
  const formik = useFormik({
    initialValues: {
      conContratoId: initialData?.conContratoId || 0,
      liqFecha: initialData?.liqFecha ? initialData.liqFecha.substring(0, 10) : new Date().toISOString().substring(0, 10),
      liqMotivo: initialData?.liqMotivo || 'RENUNCIA',
      liqVacaciones: initialData?.liqVacaciones || 0,
      liqIndemnizacion: initialData?.liqIndemnizacion || 0,
      liqBonosPendientes: initialData?.liqBonosPendientes || 0,
      liqOtros: initialData?.liqOtros || 0,
      liqDeducciones: initialData?.liqDeducciones || 0,
      liqTotal: initialData?.liqTotal || 0,
      liqDetalle: initialData?.liqDetalle || '',
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      onSubmit(values);
      onClose();
    },
    enableReinitialize: true,
  });

  // Función para calcular el liqTotal basado en los devengos y deducciones
  React.useEffect(() => {
    const devengos = formik.values.liqVacaciones + formik.values.liqIndemnizacion + formik.values.liqBonosPendientes + formik.values.liqOtros;
    const deducciones = formik.values.liqDeducciones;
    const total = devengos - deducciones;
    formik.setFieldValue('liqTotal', total > 0 ? parseFloat(total.toFixed(2)) : 0);
  }, [
    formik.values.liqVacaciones,
    formik.values.liqIndemnizacion,
    formik.values.liqBonosPendientes,
    formik.values.liqOtros,
    formik.values.liqDeducciones
  ]);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>{initialData ? 'Editar Liquidación' : 'Registrar Nueva Liquidación'}</DialogTitle>
      <Box component="form" onSubmit={formik.handleSubmit}>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid item xs={4}>
              <TextField fullWidth margin="dense" id="conContratoId" name="conContratoId" label="ID Contrato" type="number"
                value={formik.values.conContratoId} onChange={formik.handleChange} onBlur={formik.handleBlur}
                error={formik.touched.conContratoId && Boolean(formik.errors.conContratoId)} helperText={formik.touched.conContratoId && formik.errors.conContratoId} />
            </Grid>
            <Grid item xs={4}>
              <TextField fullWidth margin="dense" id="liqFecha" name="liqFecha" label="Fecha de Liquidación" type="date"
                InputLabelProps={{ shrink: true }} value={formik.values.liqFecha} onChange={formik.handleChange} onBlur={formik.handleBlur}
                error={formik.touched.liqFecha && Boolean(formik.errors.liqFecha)} helperText={formik.touched.liqFecha && formik.errors.liqFecha} />
            </Grid>
            <Grid item xs={4}>
              <FormControl fullWidth margin="dense">
                <InputLabel id="liqMotivo-label">Motivo de Liquidación</InputLabel>
                <Select labelId="liqMotivo-label" id="liqMotivo" name="liqMotivo" label="Motivo de Liquidación" value={formik.values.liqMotivo} onChange={formik.handleChange}
                  error={formik.touched.liqMotivo && Boolean(formik.errors.liqMotivo)}>
                  {MOTIVOS_OPCIONES.map(motivo => (<MenuItem key={motivo} value={motivo}>{motivo.replace('_', ' ')}</MenuItem>))}
                </Select>
              </FormControl>
            </Grid>
            
            {/* Montos Devengados */}
            <Grid item xs={12}><Typography variant="subtitle1" sx={{ mt: 1, borderBottom: '1px solid #ccc' }}>Montos Devengados</Typography></Grid>
            <Grid item xs={3}>
              <TextField fullWidth margin="dense" id="liqVacaciones" name="liqVacaciones" label="Vacaciones" type="number"
                value={formik.values.liqVacaciones} onChange={formik.handleChange} onBlur={formik.handleBlur} />
            </Grid>
            <Grid item xs={3}>
              <TextField fullWidth margin="dense" id="liqIndemnizacion" name="liqIndemnizacion" label="Indemnización" type="number"
                value={formik.values.liqIndemnizacion} onChange={formik.handleChange} onBlur={formik.handleBlur} />
            </Grid>
            <Grid item xs={3}>
              <TextField fullWidth margin="dense" id="liqBonosPendientes" name="liqBonosPendientes" label="Bonos Pendientes" type="number"
                value={formik.values.liqBonosPendientes} onChange={formik.handleChange} onBlur={formik.handleBlur} />
            </Grid>
            <Grid item xs={3}>
              <TextField fullWidth margin="dense" id="liqOtros" name="liqOtros" label="Otros Ingresos" type="number"
                value={formik.values.liqOtros} onChange={formik.handleChange} onBlur={formik.handleBlur} />
            </Grid>

            {/* Montos Deducidos y Totales */}
            <Grid item xs={6}><Typography variant="subtitle1" sx={{ mt: 1, borderBottom: '1px solid #ccc' }}>Deducciones</Typography></Grid>
            <Grid item xs={6}><Typography variant="subtitle1" sx={{ mt: 1, borderBottom: '1px solid #ccc', color: 'primary.main' }}>Total Líquido</Typography></Grid>
            <Grid item xs={6}>
              <TextField fullWidth margin="dense" id="liqDeducciones" name="liqDeducciones" label="Deducciones Totales" type="number"
                value={formik.values.liqDeducciones} onChange={formik.handleChange} onBlur={formik.handleBlur} />
            </Grid>
            <Grid item xs={6}>
              <TextField fullWidth margin="dense" id="liqTotal" name="liqTotal" label="Total a Pagar" type="number" disabled
                value={formik.values.liqTotal.toFixed(2)} />
            </Grid>

            <Grid item xs={12}>
              <TextField fullWidth margin="dense" id="liqDetalle" name="liqDetalle" label="Detalle Adicional" multiline rows={2}
                value={formik.values.liqDetalle} onChange={formik.handleChange} onBlur={formik.handleBlur} />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} color="error">Cancelar</Button>
          <Button type="submit" variant="contained">Guardar Liquidación</Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default LiquidacionForm;
