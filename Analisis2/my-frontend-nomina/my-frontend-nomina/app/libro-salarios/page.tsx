// app/libro-salarios/page.tsx
"use client";
import React, { useState } from 'react';
import { getLibroSalarios } from '@/lib/services/libroSalariosService';
import AppLayout from '@/components/AppLayout';
import {
  Typography, Container, Table, TableHead, TableRow, TableCell, TableBody, Paper,
  CircularProgress, Alert, Box, Button, TextField, TableContainer, Collapse
} from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';

// Interfaz adaptada del DTO del backend
interface LibroSalariosLinea {
  empleadoId: number;
  nombreCompleto: string;
  dpi: string;
  igssAfiliacion: string | null;
  fechaIngreso: string;
  puesto: string;
  totalSueldoOrdinario: number;
  totalHorasExtra: number;
  totalBonificacionIncentivo: number;
  totalOtrasBonificaciones: number;
  totalAguinaldo: number;
  totalBono14: number;
  totalIgss: number;
  totalIsr: number;
  totalPrestamos: number;
  totalAnticipos: number;
  totalJudiciales: number;
  totalDevengado: number;
  totalDeducciones: number;
  totalLiquido: number;
}

const validationSchema = Yup.object({
  anio: Yup.number().required('El año es requerido').integer('Debe ser un número entero').min(2000, 'Año inválido').max(new Date().getFullYear(), 'El año no puede ser futuro'),
});

const LibroSalariosPage: React.FC = () => {
  const [reporte, setReporte] = useState<LibroSalariosLinea[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const formik = useFormik({
    initialValues: {
      anio: new Date().getFullYear(),
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      setError(null);
      setReporte([]);
      setLoading(true);
      try {
        const data = await getLibroSalarios(values.anio);
        if (data.length === 0) {
          setError(`No se encontraron registros de nómina para el año ${values.anio}.`);
        }
        setReporte(data);
      } catch (err) {
        setError('Ocurrió un error al generar el reporte.');
      } finally {
        setLoading(false);
      }
    },
  });

  const currencyFormatter = new Intl.NumberFormat('es-GT', {
    style: 'currency',
    currency: 'GTQ',
  });

  return (
    <AppLayout>
      <Container maxWidth="xl">
        <Typography variant="h4" component="h1" gutterBottom>
          Reporte: Libro de Salarios (Anual)
        </Typography>

        <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
          <Box component="form" onSubmit={formik.handleSubmit} noValidate sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <TextField
              id="anio"
              name="anio"
              label="Año del Reporte"
              type="number"
              value={formik.values.anio}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.anio && Boolean(formik.errors.anio)}
              helperText={formik.touched.anio && formik.errors.anio}
              sx={{ width: '200px' }}
            />
            <Button type="submit" variant="contained" disabled={loading}>
              {loading ? <CircularProgress size={24} /> : 'Generar Reporte'}
            </Button>
          </Box>
        </Paper>
        
        <Collapse in={Boolean(error)}>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        </Collapse>

        {reporte.length > 0 && (
          <Paper elevation={3}>
            <TableContainer sx={{ maxHeight: 700 }}>
              <Table stickyHeader size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>#</TableCell>
                    <TableCell>Nombre Completo</TableCell>
                    <TableCell>DPI</TableCell>
                    <TableCell>Puesto</TableCell>
                    <TableCell>Ingreso</TableCell>
                    <TableCell align="right">Sueldo Ord.</TableCell>
                    <TableCell align="right">Horas Extra</TableCell>
                    <TableCell align="right">Bono Incentivo</TableCell>
                    <TableCell align="right">Aguinaldo</TableCell>
                    <TableCell align="right">Bono 14</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 'bold' }}>Total Devengado</TableCell>
                    <TableCell align="right">IGSS</TableCell>
                    <TableCell align="right">ISR</TableCell>
                    <TableCell align="right">Préstamos</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 'bold' }}>Total Deducciones</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 'bold' }}>Líquido a Pagar</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {reporte.map((r, index) => (
                    <TableRow key={r.empleadoId}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell>{r.nombreCompleto}</TableCell>
                      <TableCell>{r.dpi}</TableCell>
                      <TableCell>{r.puesto}</TableCell>
                      <TableCell>{new Date(r.fechaIngreso).toLocaleDateString('es-GT')}</TableCell>
                      <TableCell align="right">{currencyFormatter.format(r.totalSueldoOrdinario)}</TableCell>
                      <TableCell align="right">{currencyFormatter.format(r.totalHorasExtra)}</TableCell>
                      <TableCell align="right">{currencyFormatter.format(r.totalBonificacionIncentivo)}</TableCell>
                      <TableCell align="right">{currencyFormatter.format(r.totalAguinaldo)}</TableCell>
                      <TableCell align="right">{currencyFormatter.format(r.totalBono14)}</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 'bold' }}>{currencyFormatter.format(r.totalDevengado)}</TableCell>
                      <TableCell align="right">{currencyFormatter.format(r.totalIgss)}</TableCell>
                      <TableCell align="right">{currencyFormatter.format(r.totalIsr)}</TableCell>
                      <TableCell align="right">{currencyFormatter.format(r.totalPrestamos)}</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 'bold' }}>{currencyFormatter.format(r.totalDeducciones)}</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 'bold', color: 'green' }}>{currencyFormatter.format(r.totalLiquido)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        )}
      </Container>
    </AppLayout>
  );
};

export default LibroSalariosPage;
