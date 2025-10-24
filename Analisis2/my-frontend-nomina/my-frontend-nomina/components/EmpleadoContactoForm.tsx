'use client';

import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  TextField,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  Grid,
  InputAdornment,
  Tooltip,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  IconButton,
  DialogActions,
  FormHelperText,
} from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import SaveIcon from '@mui/icons-material/Save';
import CloseIcon from '@mui/icons-material/Close';

// Define interfaces for data structures
type Empleado = {
  id: number;
  nombreCompleto: string;
};

type ContactoEmpleado = {
  id?: number;
  empleadoId: number | ''; // Allow empty string for initial state
  telefono: string;
  email: string;
};

type Props = {
  open: boolean;
  onClose: () => void;
  onSave: (data: Omit<ContactoEmpleado, 'id'>) => void;
  initialData?: ContactoEmpleado;
};

// Validation schema using Yup
const validationSchema = Yup.object({
  empleadoId: Yup.number()
    .required('Debe seleccionar un empleado')
    .positive('Debe seleccionar un empleado'),
  telefono: Yup.string()
    .required('El teléfono es requerido')
    .matches(/^[0-9]{8}$/, 'El teléfono debe tener 8 dígitos numéricos'),
  email: Yup.string()
    .email('El formato del correo no es válido')
    .required('El correo electrónico es requerido'),
});

const EmpleadoContactoForm: React.FC<Props> = ({ open, onClose, onSave, initialData }) => {
  const [empleados, setEmpleados] = useState<Empleado[]>([]);
  const [loadingEmpleados, setLoadingEmpleados] = useState(true);

  // Formik hook for form management
  const formik = useFormik({
    initialValues: {
      empleadoId: initialData?.empleadoId || '',
      telefono: initialData?.telefono || '',
      email: initialData?.email || '',
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      onSave(values as ContactoEmpleado);
      onClose();
    },
    enableReinitialize: true, // Allows the form to update when initialData changes
  });

  // Fetch employees (simulated API call)
  useEffect(() => {
    async function fetchEmpleados() {
      try {
        setLoadingEmpleados(true);
        const response = await new Promise<Empleado[]>((resolve) =>
          setTimeout(() => resolve([
            { id: 1, nombreCompleto: 'Ana Pérez' },
            { id: 2, nombreCompleto: 'Luis Gómez' },
            { id: 3, nombreCompleto: 'Carla Torres' },
          ]), 1000)
        );
        setEmpleados(response);
      } catch (err) {
        console.error('Error cargando empleados', err);
      } finally {
        setLoadingEmpleados(false);
      }
    }
    if (open) {
      fetchEmpleados();
    }
  }, [open]);

  // Common styles for input fields
  const inputStyles = {
    '& .MuiOutlinedInput-root': {
      borderRadius: 2,
      '&.Mui-focused fieldset': {
        borderColor: '#5F77F8',
      },
    },
    '& .MuiInputLabel-root.Mui-focused': {
      color: '#5F77F8',
    },
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          borderRadius: 3,
          boxShadow: '0px 8px 24px rgba(0, 0, 0, 0.1)',
          bgcolor: '#F4F7FE',
        },
      }}
    >
      <DialogTitle
        sx={{
          textAlign: 'center',
          color: '#4A4A4A',
          fontWeight: 'bold',
          fontSize: '1.5rem',
          borderBottom: '1px solid #e0e0e0',
          mb: 2,
        }}
      >
        {initialData ? 'Editar Contacto' : 'Crear Contacto'}
      </DialogTitle>
      <Box component="form" onSubmit={formik.handleSubmit} noValidate>
        <DialogContent dividers sx={{ borderBottom: 'none' }}>
          <Grid container spacing={3}>
            {/* Employee Selector */}
            <Grid item xs={12}>
              <FormControl fullWidth error={formik.touched.empleadoId && Boolean(formik.errors.empleadoId)}>
                <InputLabel id="empleado-label">Empleado</InputLabel>
                <Select
                  labelId="empleado-label"
                  id="empleadoId"
                  name="empleadoId"
                  label="Empleado"
                  value={formik.values.empleadoId}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  disabled={loadingEmpleados}
                  startAdornment={(
                    <InputAdornment position="start">
                      <PersonOutlineIcon sx={{ color: 'action.active', ml: 1 }} />
                    </InputAdornment>
                  )}
                  sx={{
                    borderRadius: 2,
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#5F77F8',
                    },
                    '& .MuiSelect-select': {
                        paddingLeft: '14px',
                    }
                  }}
                >
                  <MenuItem value="" disabled>
                    <em>Seleccione un empleado</em>
                  </MenuItem>
                  {empleados.map((emp) => (
                    <MenuItem key={emp.id} value={emp.id}>
                      {emp.nombreCompleto}
                    </MenuItem>
                  ))}
                </Select>
                {formik.touched.empleadoId && formik.errors.empleadoId && (
                  <FormHelperText>{formik.errors.empleadoId}</FormHelperText>
                )}
              </FormControl>
            </Grid>

            {/* Phone Number Field */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                id="telefono"
                name="telefono"
                label="Teléfono"
                placeholder="8 dígitos"
                value={formik.values.telefono}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, '').slice(0, 8);
                  formik.setFieldValue('telefono', value);
                }}
                onBlur={formik.handleBlur}
                error={formik.touched.telefono && Boolean(formik.errors.telefono)}
                helperText={formik.touched.telefono && formik.errors.telefono}
                sx={inputStyles}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PhoneOutlinedIcon sx={{ color: 'action.active' }} />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            {/* Email Field */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                id="email"
                name="email"
                label="Correo Electrónico"
                placeholder="nombre@ejemplo.com"
                type="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.email && Boolean(formik.errors.email)}
                helperText={formik.touched.email && formik.errors.email}
                sx={inputStyles}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailOutlinedIcon sx={{ color: 'action.active' }} />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 2, justifyContent: 'flex-end', gap: 2 }}>
          <Tooltip title="Cancelar">
            <IconButton
              onClick={() => {
                formik.resetForm();
                onClose();
              }}
              sx={{
                color: '#FF6B6B',
                '&:hover': { bgcolor: 'rgba(255, 107, 107, 0.1)' },
              }}
            >
              <CloseIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Guardar">
            <IconButton
              type="submit"
              sx={{
                color: '#5F77F8',
                '&:hover': { bgcolor: 'rgba(95, 119, 248, 0.1)' },
              }}
            >
              <SaveIcon />
            </IconButton>
          </Tooltip>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default EmpleadoContactoForm;