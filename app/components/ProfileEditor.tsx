'use client'
import React, { useState, useCallback, useMemo } from 'react';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Avatar,
  Divider,
  Card,
  CardContent,
  CardHeader,
  Alert,
  InputAdornment,
  IconButton,
  Stack
} from '@mui/material';
import {
  Person,
  Email,
  VpnKey,
  Edit,
  Save,
  Cancel,
  Visibility,
  VisibilityOff
} from '@mui/icons-material';
import { updateProfile } from '../utils/task_utils';

interface UserInfo {
  id: string;
  username: string;
  role_id: number;
  group_id: number;
  first_name: string;
  last_name: string;
  email: string;
}

interface ProfileEditorProps {
  userInfo: UserInfo;
}

const ProfileEditor = ({ userInfo }: ProfileEditorProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  
  const [formData, setFormData] = useState({
    username: userInfo?.username || '',
    first_name: userInfo?.first_name || '',
    last_name: userInfo?.last_name || '',
    email: userInfo?.email || '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }, []);

  const handleEditToggle = useCallback(() => {
    setIsEditing(!isEditing);
    if (isEditing) {
      // Reset form data when canceling
      setFormData({
        username: userInfo?.username || '',
        first_name: userInfo?.first_name || '',
        last_name: userInfo?.last_name || '',
        email: userInfo?.email || '',
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    }
  }, [isEditing, userInfo]);

  const handleSave = useCallback(async () => {
    setLoading(true);
    setMessage(null);

    try {
      // Verificar si se deben procesar los cambios de contraseña
      const shouldChangePassword = formData.currentPassword !== '' && 
                                    formData.newPassword !== '' && 
                                    formData.confirmPassword !== '';

      // Preparar los datos del perfil (siempre se actualizan)
      const profileData = {
        username: formData.username,
        first_name: formData.first_name,
        last_name: formData.last_name,
        email: formData.email
      };

      // Si se debe cambiar la contraseña, agregar los datos de contraseña
      const updateData = shouldChangePassword 
        ? {
            ...profileData,
            currentPassword: formData.currentPassword,
            newPassword: formData.newPassword,
            confirmPassword: formData.confirmPassword
          }
        : profileData;

      console.log('Saving profile data:', updateData);
      console.log('Password change requested:', shouldChangePassword);
      
      // Llamar a la función de actualización
      const result = await updateProfile(updateData, userInfo.email, userInfo.id, shouldChangePassword);
      
      if (result.success) {
        setMessage({ type: 'success', text: result.message || 'Perfil actualizado correctamente' });
        setIsEditing(false);
        // Limpiar campos de contraseña después del éxito
        setFormData(prev => ({
          ...prev,
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        }));
      } else {
        setMessage({ type: 'error', text: result.message || 'Error al actualizar el perfil' });
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      setMessage({ type: 'error', text: 'Error inesperado al actualizar el perfil' });
    } finally {
      setLoading(false);
    }
  }, [formData, userInfo.email, userInfo.id]);

  const generateAvatar = useCallback((firstName: string, lastName: string) => {
    return `${firstName?.charAt(0) || ''}${lastName?.charAt(0) || ''}`;
  }, []);

  // Memoizar valores calculados
  const avatarText = useMemo(() => 
    generateAvatar(userInfo.first_name, userInfo.last_name), 
    [userInfo.first_name, userInfo.last_name, generateAvatar]
  );

  const isPasswordMismatch = useMemo(() => 
    formData.newPassword !== formData.confirmPassword && formData.newPassword !== '',
    [formData.newPassword, formData.confirmPassword]
  );

  const isSaveDisabled = useMemo(() => 
    loading || isPasswordMismatch,
    [loading, isPasswordMismatch]
  );

  // Callbacks memoizados para toggles de visibilidad
  const toggleShowPassword = useCallback(() => setShowPassword(!showPassword), [showPassword]);
  const toggleShowNewPassword = useCallback(() => setShowNewPassword(!showNewPassword), [showNewPassword]);
  const toggleShowConfirmPassword = useCallback(() => setShowConfirmPassword(!showConfirmPassword), [showConfirmPassword]);
  const textFieldStyle = useMemo(() => ({
    '& .MuiInputLabel-root': {
      fontSize: { xs: '0.875rem', sm: '1rem' }
    }
  }), []);

  const textFieldSizeStyle = useMemo(() => ({
    '& .MuiInputLabel-root': {
      fontSize: { xs: '0.875rem', sm: '1rem' }
    },
    '& .MuiFormHelperText-root': {
      fontSize: { xs: '0.75rem', sm: '0.875rem' }
    }
  }), []);

  return (
    <Container 
      maxWidth="md" 
      sx={{ 
        py: { xs: 2, md: 4 },
        px: { xs: 1, sm: 2, md: 3 }
      }}
    >
      <Paper 
        elevation={3} 
        sx={{ 
          p: { xs: 2, sm: 3, md: 4 } 
        }}
      >
        {/* Header Section */}
        <Box 
          display="flex" 
          flexDirection={{ xs: 'column', sm: 'row' }}
          alignItems={{ xs: 'center', sm: 'center' }}
          gap={{ xs: 2, sm: 0 }}
          mb={4}
        >
          <Avatar
            sx={{
              width: { xs: 60, sm: 80 },
              height: { xs: 60, sm: 80 },
              bgcolor: '#596AFD',
              fontSize: { xs: '1.5rem', sm: '2rem' },
              mr: { xs: 0, sm: 3 }
            }}
          >
            {avatarText}
          </Avatar>
          <Box 
            flex={1} 
            textAlign={{ xs: 'center', sm: 'left' }}
          >
            <Typography 
              variant="h4" 
              gutterBottom
              sx={{
                fontSize: { xs: '1.5rem', sm: '2rem', md: '2.125rem' }
              }}
            >
              Perfil de Usuario
            </Typography>
            <Typography 
              variant="body1" 
              color="gray"
              sx={{
                fontSize: { xs: '0.875rem', sm: '1rem' }
              }}
            >
              Gestiona tu información personal y configuración de cuenta
            </Typography>
          </Box>
          <Button
            variant={isEditing ? "outlined" : "contained"}
            startIcon={isEditing ? <Cancel /> : <Edit />}
            onClick={handleEditToggle}
            // color={isEditing ? "secondary" : "primary"}
            size="small"
            sx={{
              minWidth: { xs: '120px', sm: 'auto' },
              mt: { xs: 1, sm: 0 },
              fontSize: { xs: '0.75rem', sm: '0.875rem' },
              px: { xs: 2, sm: 3 },
              bgcolor: isEditing ? undefined : "#596AFD",
              '&:hover': {
                bgcolor: isEditing ? undefined : "#4a59d8"
              }
            }}
          >
            {isEditing ? 'Cancelar' : 'Editar Perfil'}
          </Button>
        </Box>

        <Divider sx={{ mb: { xs: 3, md: 4 } }} />

        {/* Message Alert */}
        {message && (
          <Alert 
            severity={message.type} 
            sx={{ 
              mb: 3,
              fontSize: { xs: '0.875rem', sm: '1rem' }
            }}
            onClose={() => setMessage(null)}
          >
            {message.text}
          </Alert>
        )}

        {/* Profile Information Section */}
        <Card sx={{ mb: 3 }}>
          <CardHeader
            title="Información Personal"
            titleTypographyProps={{ 
              variant: 'h6',
              fontSize: { xs: '1.1rem', sm: '1.25rem' }
            }}
            avatar={<Person sx={{ color: '#596AFD' }} />}
            sx={{
              pb: { xs: 1, sm: 2 }
            }}
          />
          <CardContent sx={{ pt: { xs: 1, sm: 2 } }}>
            <Stack spacing={{ xs: 2, sm: 3 }}>
              <Box 
                display="flex" 
                gap={{ xs: 1.5, sm: 2 }} 
                flexDirection={{ xs: 'column', sm: 'row' }}
              >
                <TextField
                  fullWidth
                  label="Nombre de Usuario"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  variant="outlined"
                  size="small"
                  sx={textFieldStyle}
                />
                <TextField
                  fullWidth
                  label="Correo Electrónico"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  variant="outlined"
                  size="small"
                  sx={{
                    '& .MuiInputLabel-root': {
                      fontSize: { xs: '0.875rem', sm: '1rem' }
                    }
                  }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }} />
                      </InputAdornment>
                    ),
                  }}
                />
              </Box>
              <Box 
                display="flex" 
                gap={{ xs: 1.5, sm: 2 }} 
                flexDirection={{ xs: 'column', sm: 'row' }}
              >
                <TextField
                  fullWidth
                  label="Nombres"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  variant="outlined"
                  size="small"
                  sx={{
                    '& .MuiInputLabel-root': {
                      fontSize: { xs: '0.875rem', sm: '1rem' }
                    }
                  }}
                />
                <TextField
                  fullWidth
                  label="Apellidos"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  variant="outlined"
                  size="small"
                  sx={{
                    '& .MuiInputLabel-root': {
                      fontSize: { xs: '0.875rem', sm: '1rem' }
                    }
                  }}
                />
              </Box>
            </Stack>
          </CardContent>
        </Card>

        {/* Password Change Section */}
        {isEditing && (
          <Card>
            <CardHeader
              title="Cambiar Contraseña"
              titleTypographyProps={{ 
                variant: 'h6',
                fontSize: { xs: '1.1rem', sm: '1.25rem' }
              }}
              avatar={<VpnKey color="primary" />}
              sx={{
                pb: { xs: 1, sm: 2 }
              }}
            />
            <CardContent sx={{ pt: { xs: 1, sm: 2 } }}>
              <Alert 
                severity="info" 
                sx={{ 
                  mb: { xs: 2, sm: 3 },
                  fontSize: { xs: '0.875rem', sm: '1rem' }
                }}
              >
                Deja estos campos vacíos si no deseas cambiar tu contraseña
              </Alert>
              <Stack spacing={{ xs: 2, sm: 3 }}>
                <TextField
                  fullWidth
                  label="Contraseña Actual"
                  name="currentPassword"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.currentPassword}
                  onChange={handleInputChange}
                  variant="outlined"
                  size="small"
                  sx={{
                    '& .MuiInputLabel-root': {
                      fontSize: { xs: '0.875rem', sm: '1rem' }
                    }
                  }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={toggleShowPassword}
                          edge="end"
                          size="small"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
                <Box 
                  display="flex" 
                  gap={{ xs: 1.5, sm: 2 }} 
                  flexDirection={{ xs: 'column', sm: 'row' }}
                >
                  <TextField
                    fullWidth
                    label="Nueva Contraseña"
                    name="newPassword"
                    type={showNewPassword ? 'text' : 'password'}
                    value={formData.newPassword}
                    onChange={handleInputChange}
                    variant="outlined"
                    size="small"
                    sx={{
                      '& .MuiInputLabel-root': {
                        fontSize: { xs: '0.875rem', sm: '1rem' }
                      }
                    }}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowNewPassword(!showNewPassword)}
                            edge="end"
                            size="small"
                          >
                            {showNewPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                  <TextField
                    fullWidth
                    label="Confirmar Nueva Contraseña"
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    variant="outlined"
                    size="small"
                    error={isPasswordMismatch}
                    helperText={
                      isPasswordMismatch
                        ? 'Las contraseñas no coinciden'
                        : ''
                    }
                    sx={{
                      '& .MuiInputLabel-root': {
                        fontSize: { xs: '0.875rem', sm: '1rem' }
                      },
                      '& .MuiFormHelperText-root': {
                        fontSize: { xs: '0.75rem', sm: '0.875rem' }
                      }
                    }}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            edge="end"
                            size="small"
                          >
                            {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                </Box>
              </Stack>
            </CardContent>
          </Card>
        )}

        {/* Save Button */}
        {isEditing && (
          <Box 
            mt={{ xs: 3, sm: 4 }} 
            display="flex" 
            justifyContent={{ xs: 'center', sm: 'flex-end' }}
          >
            <Button
              variant="contained"
              startIcon={<Save sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }} />}
              onClick={handleSave}
              size="large"
              disabled={isSaveDisabled}
              sx={{
                minWidth: { xs: '200px', sm: 'auto' },
                fontSize: { xs: '0.875rem', sm: '1rem' },
                px: { xs: 3, sm: 4 },
                py: { xs: 1, sm: 1.5 },
                bgcolor: '#596AFD',
                '&:hover': {
                  bgcolor: '#4a59d8'
                }
              }}
            >
              {loading ? 'Guardando...' : 'Guardar Cambios'}
            </Button>
          </Box>
        )}
      </Paper>
    </Container>
  );
};

export default ProfileEditor;
