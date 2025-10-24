import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  TextField,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  Grid,
  useTheme,
  InputAdornment,
  Tooltip,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  IconButton,
  DialogActions
} from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined';
import VpnKeyOutlinedIcon from '@mui/icons-material/VpnKeyOutlined';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import EventNoteOutlinedIcon from '@mui/icons-material/EventNoteOutlined';
import ApartmentOutlinedIcon from '@mui/icons-material/ApartmentOutlined';
import SaveIcon from '@mui/icons-material/Save';
import CloseIcon from '@mui/icons-material/Close';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

interface Empleado {
  empEmpleadoId?: number;
  empCodigoEmp: string;
  empNombres: string;
  empApellidos: string;
  empDpi?: string;
  empNit?: string;
  empFechaNac?: string;
  empDepartamentoId?: number | null;
}

interface EmpleadoFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (values: Empleado) => void;
  initialData?: Empleado | null;
}

const mockDepartments = [
  { id: 1, name: 'Recursos Humanos' },
  { id: 2, name: 'Contabilidad' },
  { id: 3, name: 'Tecnología' },
  { id: 4, name: 'Ventas' },
];

const validationSchema = Yup.object({
  empCodigoEmp: Yup.string().required('El código es requerido'),
  empNombres: Yup.string().required('El nombre es requerido'),
  empApellidos: Yup.string().required('El apellido es requerido'),
  empDpi: Yup.string()
    .nullable()
    .matches(/^[0-9]{13}$/, 'El DPI debe tener 13 dígitos numéricos'),
  empNit: Yup.string()
    .nullable()
    .max(9, 'El NIT no puede tener más de 9 caracteres')
    .matches(/^[0-9kK-]*$/, 'El NIT solo puede contener números, guiones y la letra k'),
  empFechaNac: Yup.date()
    .nullable()
    .max(new Date(), 'La fecha de nacimiento no puede ser en el futuro'),
  empDepartamentoId: Yup.number().nullable().typeError('Seleccione un departamento'),
});

const EmpleadoForm: React.FC<EmpleadoFormProps> = ({
  open,
  onClose,
  onSubmit,
  initialData,
}) => {
  const formik = useFormik({
    initialValues: {
      empCodigoEmp: initialData?.empCodigoEmp || '',
      empNombres: initialData?.empNombres || '',
      empApellidos: initialData?.empApellidos || '',
      empDpi: initialData?.empDpi || '',
      empNit: initialData?.empNit || '',
      empFechaNac: initialData?.empFechaNac || '',
      empDepartamentoId: initialData?.empDepartamentoId || null,
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      onSubmit(values);
      onClose();
    },
    enableReinitialize: true,
  });

  const theme = useTheme();

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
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
          {initialData ? 'Editar Empleado' : 'Crear Empleado'}
        </DialogTitle>
        <Box component="form" onSubmit={formik.handleSubmit}>
          <DialogContent dividers sx={{ borderBottom: 'none' }}>
            <Grid container spacing={3}>
              {/* Campos del formulario... (sin cambios aquí) */}
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  id="empCodigoEmp"
                  name="empCodigoEmp"
                  label="Código de Empleado"
                  variant="outlined"
                  placeholder="Ej: EMP-001"
                  value={formik.values.empCodigoEmp}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.empCodigoEmp &&
                    Boolean(formik.errors.empCodigoEmp)
                  }
                  helperText={
                    formik.touched.empCodigoEmp && formik.errors.empCodigoEmp
                  }
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      '&.Mui-focused fieldset': {
                        borderColor: '#5F77F8',
                      },
                    },
                    '& .MuiInputLabel-root.Mui-focused': {
                      color: '#5F77F8',
                    },
                  }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <VpnKeyOutlinedIcon sx={{ color: 'action.active' }} />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  id="empNombres"
                  name="empNombres"
                  label="Nombres"
                  variant="outlined"
                  placeholder="Ej: Juan Antonio"
                  value={formik.values.empNombres}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.empNombres &&
                    Boolean(formik.errors.empNombres)
                  }
                  helperText={
                    formik.touched.empNombres && formik.errors.empNombres
                  }
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      '&.Mui-focused fieldset': {
                        borderColor: '#5F77F8',
                      },
                    },
                    '& .MuiInputLabel-root.Mui-focused': {
                      color: '#5F77F8',
                    },
                  }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonOutlineIcon sx={{ color: 'action.active' }} />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  id="empApellidos"
                  name="empApellidos"
                  label="Apellidos"
                  variant="outlined"
                  placeholder="Ej: Pérez García"
                  value={formik.values.empApellidos}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.empApellidos &&
                    Boolean(formik.errors.empApellidos)
                  }
                  helperText={
                    formik.touched.empApellidos && formik.errors.empApellidos
                  }
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      '&.Mui-focused fieldset': {
                        borderColor: '#5F77F8',
                      },
                    },
                    '& .MuiInputLabel-root.Mui-focused': {
                      color: '#5F77F8',
                    },
                  }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <AccountCircleOutlinedIcon sx={{ color: 'action.active' }} />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  id="empDpi"
                  name="empDpi"
                  label="DPI"
                  variant="outlined"
                  placeholder="13 dígitos"
                  value={formik.values.empDpi}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '').slice(0, 13);
                    formik.setFieldValue('empDpi', value);
                  }}
                  onBlur={formik.handleBlur}
                  error={formik.touched.empDpi && Boolean(formik.errors.empDpi)}
                  helperText={
                    formik.touched.empDpi && formik.errors.empDpi
                      ? formik.errors.empDpi
                      : 'Escriba el DPI de 13 dígitos sin guiones ni espacios'
                  }
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      '&.Mui-focused fieldset': {
                        borderColor: '#5F77F8',
                      },
                    },
                    '& .MuiInputLabel-root.Mui-focused': {
                      color: '#5F77F8',
                    },
                  }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <BadgeOutlinedIcon sx={{ color: 'action.active' }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <Tooltip title="Número de Identificación Personal (DPI) de Guatemala, 13 dígitos numéricos.">
                          <InfoOutlinedIcon color="action" />
                        </Tooltip>
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  id="empNit"
                  name="empNit"
                  label="NIT"
                  variant="outlined"
                  placeholder="Máximo 9 caracteres"
                  value={formik.values.empNit}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.empNit && Boolean(formik.errors.empNit)}
                  helperText={formik.touched.empNit && formik.errors.empNit}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      '&.Mui-focused fieldset': {
                        borderColor: '#5F77F8',
                      },
                    },
                    '& .MuiInputLabel-root.Mui-focused': {
                      color: '#5F77F8',
                    },
                  }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <VpnKeyOutlinedIcon sx={{ color: 'action.active' }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <Tooltip title="Número de Identificación Tributaria (NIT) de Guatemala. Puede incluir letras y guiones.">
                          <InfoOutlinedIcon color="action" />
                        </Tooltip>
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <DatePicker
                  label="Fecha de Nacimiento"
                  inputFormat="dd/MM/yyyy"
                  value={formik.values.empFechaNac ? new Date(formik.values.empFechaNac) : null}
                  onChange={(newValue) => {
                    formik.setFieldValue('empFechaNac', newValue ? newValue.toISOString().split('T')[0] : '');
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      fullWidth
                      variant="outlined"
                      id="empFechaNac"
                      name="empFechaNac"
                      onBlur={formik.handleBlur}
                      error={formik.touched.empFechaNac && Boolean(formik.errors.empFechaNac)}
                      helperText={
                        formik.touched.empFechaNac && formik.errors.empFechaNac
                          ? formik.errors.empFechaNac
                          : 'Seleccione una fecha'
                      }
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2,
                          '&.Mui-focused fieldset': {
                            borderColor: '#5F77F8',
                          },
                        },
                        '& .MuiInputLabel-root.Mui-focused': {
                          color: '#5F77F8',
                        },
                      }}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <EventNoteOutlinedIcon sx={{ color: 'action.active' }} />
                          </InputAdornment>
                        ),
                      }}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth variant="outlined">
                  <InputLabel id="empDepartamentoId-label">Departamento</InputLabel>
                  <Select
                    labelId="empDepartamentoId-label"
                    id="empDepartamentoId"
                    name="empDepartamentoId"
                    label="Departamento"
                    value={formik.values.empDepartamentoId || ''}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                      formik.touched.empDepartamentoId &&
                      Boolean(formik.errors.empDepartamentoId)
                    }
                    sx={{
                      borderRadius: 2,
                      '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#5F77F8',
                      },
                    }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <ApartmentOutlinedIcon sx={{ color: 'action.active' }} />
                        </InputAdornment>
                      ),
                    }}
                  >
                    <MenuItem value="">
                      <em>Seleccione un departamento</em>
                    </MenuItem>
                    {mockDepartments.map((dept) => (
                      <MenuItem key={dept.id} value={dept.id}>
                        {dept.name}
                      </MenuItem>
                    ))}
                  </Select>
                  {formik.touched.empDepartamentoId && formik.errors.empDepartamentoId && (
                    <Box component="span" sx={{ color: 'red', fontSize: '0.75rem', mt: 0.5 }}>
                      {formik.errors.empDepartamentoId}
                    </Box>
                  )}
                </FormControl>
              </Grid>
            </Grid>
          </DialogContent>
          {/* Aquí se eliminaron las propiedades bgcolor y boxShadow */}
          <DialogActions sx={{ p: 2, justifyContent: 'flex-end', gap: 2 }}>
            <Tooltip title="Cancelar">
              <IconButton 
                onClick={onClose} 
                sx={{ 
                  color: '#FF6B6B',
                  '&:hover': {
                    bgcolor: 'rgba(255, 107, 107, 0.1)',
                  },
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
                  '&:hover': {
                    bgcolor: 'rgba(95, 119, 248, 0.1)',
                  },
                }}
              >
                <SaveIcon />
              </IconButton>
            </Tooltip>
          </DialogActions>
        </Box>
      </Dialog>
    </LocalizationProvider>
  );
};

export default EmpleadoForm;