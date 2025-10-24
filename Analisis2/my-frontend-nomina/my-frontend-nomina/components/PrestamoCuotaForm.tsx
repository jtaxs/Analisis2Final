// components/PrestamoCuotaForm.tsx
import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { TextField, Button, Box, Dialog, DialogTitle, DialogContent, DialogActions, Grid, Select, MenuItem, FormControl, InputLabel } from '@mui/material';

interface PrestamoCuota {
  prcCuotaId?: number;
  prePrestamoId: number;
  prcNumero: number;
  prcFechaPactada: string;
  prcMontoTotal: number;
  prcMontoCapital?: number;
  prcMontoInteres?: number;
  prcPagada: string;
  prcFechaPago?: string;
}

interface PrestamoCuotaFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (values: PrestamoCuota) => void;
  initialData?: PrestamoCuota | null;
}

const validationSchema = Yup.object({
  prePrestamoId: Yup.number().required('El ID del préstamo es requerido').integer('Debe ser un número entero'),
  prcNumero: Yup.number().required('El número de cuota es requerido').integer('Debe ser un número entero').min(1, 'Mínimo 1'),
  prcFechaPactada: Yup.string().required('La fecha pactada es requerida'),
  prcMontoTotal: Yup.number().required('El monto total es requerido').positive('Debe ser un monto positivo'),
  prcMontoCapital: Yup.number().min(0, 'El monto debe ser positivo o cero'),
  prcMontoInteres: Yup.number().min(0, 'El monto debe ser positivo o cero'),
  prcPagada: Yup.string().required('El estado de pago es requerido'),
});

const PrestamoCuotaForm: React.FC<PrestamoCuotaFormProps> = ({ open, onClose, onSubmit, initialData }) => {
  const formik = useFormik({
    initialValues: {
      prePrestamoId: initialData?.prePrestamoId || 0,
      prcNumero: initialData?.prcNumero || 1,
      prcFechaPactada: initialData?.prcFechaPactada ? initialData.prcFechaPactada.substring(0, 10) : '',
      prcMontoTotal: initialData?.prcMontoTotal || 0,
      prcMontoCapital: initialData?.prcMontoCapital || 0,
      prcMontoInteres: initialData?.prcMontoInteres || 0,
      prcPagada: initialData?.prcPagada || 'N',
      prcFechaPago: initialData?.prcFechaPago ? initialData.prcFechaPago.substring(0, 10) : '',
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      onSubmit(values);
      onClose();
    },
    enableReinitialize: true,
  });

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>{initialData ? 'Editar Cuota de Préstamo' : 'Registrar Cuota de Préstamo'}</DialogTitle>
      <Box component="form" onSubmit={formik.handleSubmit}>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField fullWidth margin="dense" id="prePrestamoId" name="prePrestamoId" label="ID Préstamo" type="number"
                value={formik.values.prePrestamoId} onChange={formik.handleChange} onBlur={formik.handleBlur}
                error={formik.touched.prePrestamoId && Boolean(formik.errors.prePrestamoId)} helperText={formik.touched.prePrestamoId && formik.errors.prePrestamoId} />
            </Grid>
            <Grid item xs={6}>
              <TextField fullWidth margin="dense" id="prcNumero" name="prcNumero" label="Número de Cuota" type="number"
                value={formik.values.prcNumero} onChange={formik.handleChange} onBlur={formik.handleBlur}
                error={formik.touched.prcNumero && Boolean(formik.errors.prcNumero)} helperText={formik.touched.prcNumero && formik.errors.prcNumero} />
            </Grid>
            <Grid item xs={6}>
              <TextField fullWidth margin="dense" id="prcFechaPactada" name="prcFechaPactada" label="Fecha Pactada" type="date"
                InputLabelProps={{ shrink: true }} value={formik.values.prcFechaPactada} onChange={formik.handleChange} onBlur={formik.handleBlur}
                error={formik.touched.prcFechaPactada && Boolean(formik.errors.prcFechaPactada)} helperText={formik.touched.prcFechaPactada && formik.errors.prcFechaPactada} />
            </Grid>
            <Grid item xs={6}>
              <FormControl fullWidth margin="dense">
                <InputLabel id="prcPagada-label">Estado de Pago</InputLabel>
                <Select labelId="prcPagada-label" id="prcPagada" name="prcPagada" label="Estado de Pago" value={formik.values.prcPagada} onChange={formik.handleChange}
                  error={formik.touched.prcPagada && Boolean(formik.errors.prcPagada)}>
                  <MenuItem value="S">Pagada</MenuItem>
                  <MenuItem value="N">Pendiente</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={4}>
              <TextField fullWidth margin="dense" id="prcMontoTotal" name="prcMontoTotal" label="Monto Total" type="number"
                value={formik.values.prcMontoTotal} onChange={formik.handleChange} onBlur={formik.handleBlur}
                error={formik.touched.prcMontoTotal && Boolean(formik.errors.prcMontoTotal)} helperText={formik.touched.prcMontoTotal && formik.errors.prcMontoTotal} />
            </Grid>
            <Grid item xs={4}>
              <TextField fullWidth margin="dense" id="prcMontoCapital" name="prcMontoCapital" label="Monto Capital" type="number"
                value={formik.values.prcMontoCapital} onChange={formik.handleChange} onBlur={formik.handleBlur}
                error={formik.touched.prcMontoCapital && Boolean(formik.errors.prcMontoCapital)} helperText={formik.touched.prcMontoCapital && formik.errors.prcMontoCapital} />
            </Grid>
            <Grid item xs={4}>
              <TextField fullWidth margin="dense" id="prcMontoInteres" name="prcMontoInteres" label="Monto Interés" type="number"
                value={formik.values.prcMontoInteres} onChange={formik.handleChange} onBlur={formik.handleBlur}
                error={formik.touched.prcMontoInteres && Boolean(formik.errors.prcMontoInteres)} helperText={formik.touched.prcMontoInteres && formik.errors.prcMontoInteres} />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth margin="dense" id="prcFechaPago" name="prcFechaPago" label="Fecha de Pago Real" type="date"
                InputLabelProps={{ shrink: true }} value={formik.values.prcFechaPago} onChange={formik.handleChange} onBlur={formik.handleBlur} />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} color="error">Cancelar</Button>
          <Button type="submit" variant="contained">Guardar Cuota</Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default PrestamoCuotaForm;
