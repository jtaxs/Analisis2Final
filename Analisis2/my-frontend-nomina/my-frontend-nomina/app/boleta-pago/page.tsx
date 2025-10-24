// app/boleta-pago/page.tsx
"use client";
import React, { useState } from 'react';
import { getBoletaPago } from '@/lib/services/boletaPagoService';
import AppLayout from '@/components/AppLayout';
import {
    Typography, Container, Paper, CircularProgress, Alert, Box, Button, TextField, Grid, Divider, TableContainer, Table, TableHead, TableRow, TableCell, TableBody
} from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';

// Interfaz adaptada del DTO del backend
interface DetalleItem {
    concepto: string;
    monto: number;
    tipo: string;
}

interface BoletaPago {
    nominaId: number;
    periodoNombre: string;
    fechaCalculo: string;
    empleadoId: number;
    nombreCompleto: string;
    puesto: string;
    departamento: string;
    salarioBaseContrato: number;
    percepciones: DetalleItem[];
    totalPercepciones: number;
    deducciones: DetalleItem[];
    totalDeducciones: number;
    totalLiquido: number;
}

const validationSchema = Yup.object({
    nominaId: Yup.number().required('ID de Nómina es requerido').integer('Debe ser un número entero'),
    contratoId: Yup.number().required('ID de Contrato es requerido').integer('Debe ser un número entero'),
});

const BoletaPagoPage: React.FC = () => {
    const [boleta, setBoleta] = useState<BoletaPago | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const currencyFormatter = new Intl.NumberFormat('es-GT', {
        style: 'currency',
        currency: 'GTQ',
    });

    const formik = useFormik({
        initialValues: {
            nominaId: 1, // Ejemplo
            contratoId: 1, // Ejemplo
        },
        validationSchema: validationSchema,
        onSubmit: async (values) => {
            setError(null);
            setBoleta(null);
            setLoading(true);
            try {
                const data = await getBoletaPago(values.nominaId, values.contratoId);
                setBoleta(data);
            } catch (err: any) {
                const message = err.response?.data?.message || 'Error al generar la boleta. Verifique que los IDs existan y tengan detalles de nómina.';
                setError(message);
            } finally {
                setLoading(false);
            }
        },
    });

    // Componente interno para renderizar los detalles
    const DetalleTable = ({ items, title }: { items: DetalleItem[], title: string }) => (
        <TableContainer component={Box} sx={{ mt: 2 }}>
            <Typography variant="subtitle1" gutterBottom>{title}</Typography>
            <Table size="small">
                <TableHead>
                    <TableRow>
                        <TableCell>Concepto</TableCell>
                        <TableCell align="right">Monto</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {items.map((item, index) => (
                        <TableRow key={index}>
                            <TableCell>{item.concepto}</TableCell>
                            <TableCell align="right">{currencyFormatter.format(item.monto)}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );

    return (
        <AppLayout>
            <Container maxWidth="lg">
                <Typography variant="h4" component="h1" gutterBottom>
                    Reporte: Boleta de Pago Detallada
                </Typography>

                <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
                    <Box component="form" onSubmit={formik.handleSubmit} noValidate>
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={4}>
                                <TextField
                                    fullWidth
                                    id="nominaId"
                                    name="nominaId"
                                    label="ID Nómina"
                                    type="number"
                                    value={formik.values.nominaId}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.nominaId && Boolean(formik.errors.nominaId)}
                                    helperText={formik.touched.nominaId && formik.errors.nominaId}
                                />
                            </Grid>
                            <Grid item xs={12} sm={4}>
                                <TextField
                                    fullWidth
                                    id="contratoId"
                                    name="contratoId"
                                    label="ID Contrato"
                                    type="number"
                                    value={formik.values.contratoId}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.contratoId && Boolean(formik.errors.contratoId)}
                                    helperText={formik.touched.contratoId && formik.errors.contratoId}
                                />
                            </Grid>
                            <Grid item xs={12} sm={4}>
                                <Button type="submit" variant="contained" fullWidth sx={{ height: '56px' }} disabled={loading}>
                                    {loading ? <CircularProgress size={24} /> : 'Generar Boleta'}
                                </Button>
                            </Grid>
                        </Grid>
                    </Box>
                </Paper>

                {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

                {boleta && (
                    <Paper elevation={3} sx={{ p: 4 }}>
                        <Typography variant="h5" gutterBottom sx={{ mb: 2 }}>
                            Boleta de Pago
                        </Typography>
                        <Divider sx={{ mb: 2 }} />

                        {/* Sección de Encabezado */}
                        <Grid container spacing={2} sx={{ mb: 3 }}>
                            <Grid item xs={12} sm={6}>
                                <Typography variant="body1">**Empleado:** {boleta.nombreCompleto} ({boleta.empleadoId})</Typography>
                                <Typography variant="body1">**Puesto:** {boleta.puesto}</Typography>
                                <Typography variant="body1">**Departamento:** {boleta.departamento}</Typography>
                            </Grid>
                            <Grid item xs={12} sm={6} sx={{ textAlign: { sm: 'right' } }}>
                                <Typography variant="body1">**Nómina ID:** {boleta.nominaId}</Typography>
                                <Typography variant="body1">**Período:** {boleta.periodoNombre}</Typography>
                                <Typography variant="body1">**Salario Base:** {currencyFormatter.format(boleta.salarioBaseContrato)}</Typography>
                            </Grid>
                        </Grid>

                        {/* Sección de Percepciones y Deducciones */}
                        <Grid container spacing={4}>
                            <Grid item xs={12} md={6}>
                                <DetalleTable items={boleta.percepciones} title="Percepciones (Ingresos)" />
                                <Box sx={{ mt: 2, p: 1, bgcolor: '#e0f2f1', borderRadius: 1 }}>
                                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                                        TOTAL PERCEPCIONES: {currencyFormatter.format(boleta.totalPercepciones)}
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid item xs={12} md={6}>
                                <DetalleTable items={boleta.deducciones} title="Deducciones" />
                                <Box sx={{ mt: 2, p: 1, bgcolor: '#ffebee', borderRadius: 1 }}>
                                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                                        TOTAL DEDUCCIONES: {currencyFormatter.format(boleta.totalDeducciones)}
                                    </Typography>
                                </Box>
                            </Grid>
                        </Grid>
                        
                        <Divider sx={{ my: 3 }} />

                        {/* Sección de Total Líquido */}
                        <Box sx={{ p: 2, bgcolor: '#f1f1f1', borderRadius: 1, textAlign: 'right' }}>
                            <Typography variant="h5" color="primary">
                                TOTAL LÍQUIDO A RECIBIR: {currencyFormatter.format(boleta.totalLiquido)}
                            </Typography>
                        </Box>
                    </Paper>
                )}
            </Container>
        </AppLayout>
    );
};

export default BoletaPagoPage;
