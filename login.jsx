

// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import {
//   Box, Typography, TextField, Button, Paper, Grid, Link,
//   InputAdornment, IconButton, FormControlLabel, Checkbox, CircularProgress
// } from '@mui/material';
// import {
//   Email as EmailIcon, Lock as LockIcon,
//   Visibility, VisibilityOff
// } from '@mui/icons-material';
// import { styled, keyframes } from '@mui/material/styles';
// import { useAuth } from '../contexts/AuthContext';


// // Styled Components
// const StyledPaper = styled(Paper)(({ theme }) => ({
//   padding: theme.spacing(4),
//   maxWidth: 400,
//   margin: 'auto',
//   marginTop: theme.spacing(8),
//   backgroundColor: 'rgba(10, 25, 47, 0.3)',
//   backdropFilter: 'blur(20px) saturate(180%)',
//   WebkitBackdropFilter: 'blur(20px) saturate(180%)',
//   color: '#E6F1FF',
//   borderRadius: '16px',
//   border: '1px solid rgba(100, 255, 218, 0.2)',
//   boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
// }));

// const LogoTitle = styled(Typography)(() => ({
//   color: '#64FFDA',
//   fontWeight: 700,
//   textAlign: 'center',
//   marginBottom: '8px',
// }));

// const Subtitle = styled(Typography)(() => ({
//   color: '#CCD6F6',
//   textAlign: 'center',
//   marginBottom: '32px',
// }));

// const LoginButton = styled(Button)(() => ({
//   marginTop: '24px',
//   padding: '12px',
//   backgroundColor: '#1E4B5A',
//   color: '#FFFFFF',
//   borderRadius: '8px',
//   textTransform: 'none',
//   fontSize: '1rem',
//   fontWeight: 500,
//   transition: 'all 0.3s ease',
//   '&:hover': {
//     backgroundColor: '#64FFDA',
//     color: '#0A192F',
//     transform: 'translateY(-2px)',
//     boxShadow: '0 4px 12px rgba(100, 255, 218, 0.2)',
//   },
// }));

// const gradientShift = keyframes`
//   0% {
//     background-position: 0% 50%;
//   }
//   50% {
//     background-position: 100% 50%;
//   }
//   100% {
//     background-position: 0% 50%;
//   }
// `;

// const NatureBackground = styled(Box)(() => ({
//   position: 'fixed',
//   top: 0,
//   left: 0,
//   width: '100%',
//   height: '100%',
//   zIndex: -1,
//   background: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #4facfe 75%, #00f2fe 100%)',
//   backgroundSize: '400% 400%',
//   animation: `${gradientShift} 15s ease infinite`,
//   '&::before': {
//     content: '""',
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     width: '100%',
//     height: '100%',
//     background: 'radial-gradient(circle at 20% 50%, rgba(100, 255, 218, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(118, 75, 162, 0.3) 0%, transparent 50%)',
//   },
//   '&::after': {
//     content: '""',
//     position: 'absolute',
//     bottom: 0,
//     right: 0,
//     width: '40%',
//     height: '40%',
//     backgroundImage: 'radial-gradient(circle at 70% 80%, rgba(100, 255, 218, 0.2) 0%, transparent 50%)',
//   },
// }));

// const Login = () => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     username: '',
//     password: '',
//     rememberMe: false
//   });

//   const { login } = useAuth();
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   useEffect(() => {
//     const remembered = localStorage.getItem('rememberedUsername');
//     if (remembered) {
//       setFormData(prev => ({
//         ...prev,
//         username: remembered,
//         rememberMe: true
//       }));
//     }
//   }, []);

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value
//     }));
//   };

//   const handleTogglePassword = () => {
//     setShowPassword(!showPassword);
//   };

//   // Mock user data for frontend testing
//   const mockUsers = {
//     'admin': { 
//       userId: 1, 
//       username: 'admin', 
//       role: 'ADMIN', 
//       status: 'ACTIVE',
//       email: 'admin@school.com'
//     },
//     'headmaster': { 
//       userId: 2, 
//       username: 'headmaster', 
//       role: 'HEADMASTER', 
//       status: 'ACTIVE',
//       email: 'headmaster@school.com'
//     },
//     'teacher': { 
//       userId: 3, 
//       username: 'teacher', 
//       role: 'TEACHER', 
//       status: 'ACTIVE',
//       email: 'teacher@school.com'
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');

//     const { username, password } = formData;
    
//     if (!username || !password) {
//       setError('Username and password are required');
//       return;
//     }

//     try {
//       setLoading(true);

//       // Simulate API delay
//       await new Promise(resolve => setTimeout(resolve, 1000));

//       // Frontend-only authentication
//       if (username === 'admin' && password === 'admin') {
//         const user = mockUsers['admin'];
        
//         localStorage.setItem('user', JSON.stringify(user));
//         localStorage.setItem('userRole', user.role);
//         localStorage.setItem('userId', user.userId);
//         localStorage.setItem('userStatus', user.status);
//         localStorage.setItem('isAuthenticated', 'true');

//         if (formData.rememberMe) {
//           localStorage.setItem('rememberedUsername', username);
//         } else {
//           localStorage.removeItem('rememberedUsername');
//         }

//         login(user);
//         navigate('/dashboard');
        
//       } else if (username === 'headmaster' && password === 'headmaster') {
//         const user = mockUsers['headmaster'];
        
//         localStorage.setItem('user', JSON.stringify(user));
//         localStorage.setItem('userRole', user.role);
//         localStorage.setItem('userId', user.userId);
//         localStorage.setItem('userStatus', user.status);
//         localStorage.setItem('isAuthenticated', 'true');

//         if (formData.rememberMe) {
//           localStorage.setItem('rememberedUsername', username);
//         } else {
//           localStorage.removeItem('rememberedUsername');
//         }

//         login(user);
//         navigate('/headmaster-dashboard');
        
//       } else if (username === 'teacher' && password === 'teacher') {
//         const user = mockUsers['teacher'];
        
//         localStorage.setItem('user', JSON.stringify(user));
//         localStorage.setItem('userRole', user.role);
//         localStorage.setItem('userId', user.userId);
//         localStorage.setItem('userStatus', user.status);
//         localStorage.setItem('isAuthenticated', 'true');

//         if (formData.rememberMe) {
//           localStorage.setItem('rememberedUsername', username);
//         } else {
//           localStorage.removeItem('rememberedUsername');
//         }

//         login(user);
//         navigate('/teacher-dashboard');
        
//       } else {
//         setError('Invalid credentials. Use: admin/admin, headmaster/headmaster, or teacher/teacher');
//       }

//     } catch (err) {
//       setError('Login failed. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Box  sx={{
//         display: 'flex',
//         justifyContent: 'center',
//         alignItems: 'center',
//         minHeight: '100vh',
//         width: '100vw', // ensure it spans the full viewport so centering works
//         boxSizing: 'border-box',
//         padding: '20px',
//         position: 'relative',
//         overflow: 'hidden',
//       }}>
//       <NatureBackground />
//       <StyledPaper elevation={0}>
//         <Box sx={{ textAlign: 'center', mb: 2 }}>
//           <LogoTitle variant="h4">USER LOGIN</LogoTitle>
//           <Subtitle variant="h4">SPMonitor</Subtitle>
          
//         </Box>

//         {error && (
//           <Box sx={{
//             backgroundColor: 'rgba(255, 80, 80, 0.2)',
//             color: '#FF5050',
//             p: 2,
//             mb: 3,
//             borderRadius: 1,
//             textAlign: 'center',
//             border: '1px solid rgba(255, 80, 80, 0.3)',
//           }}>
//             {error}
//           </Box>
//         )}

//         <form onSubmit={handleSubmit}>
//           <TextField
//             fullWidth
//             label="Username"
//             name="username"
//             value={formData.username}
//             onChange={handleChange}
//             margin="normal"
//             variant="outlined"
//             required
//             InputProps={{
//               startAdornment: (
//                 <InputAdornment position="start">
//                   <EmailIcon sx={{ color: '#64FFDA' }} />
//                 </InputAdornment>
//               ),
//               sx: {
//                 color: '#E6F1FF',
//                 borderRadius: '8px',
//                 '& .MuiOutlinedInput-notchedOutline': { borderColor: '#233554' },
//                 '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#64FFDA' },
//                 '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#64FFDA' },
//               }
//             }}
//             InputLabelProps={{ style: { color: '#8892B0' } }}
//           />

//           <TextField
//             fullWidth
//             label="Password"
//             name="password"
//             type={showPassword ? 'text' : 'password'}
//             value={formData.password}
//             onChange={handleChange}
//             margin="normal"
//             variant="outlined"
//             required
//             InputProps={{
//               startAdornment: (
//                 <InputAdornment position="start">
//                   <LockIcon sx={{ color: '#64FFDA' }} />
//                 </InputAdornment>
//               ),
//               endAdornment: (
//                 <InputAdornment position="end">
//                   <IconButton onClick={handleTogglePassword} edge="end" sx={{ color: '#64FFDA' }}>
//                     {showPassword ? <VisibilityOff /> : <Visibility />}
//                   </IconButton>
//                 </InputAdornment>
//               ),
//               sx: {
//                 color: '#E6F1FF',
//                 borderRadius: '8px',
//                 '& .MuiOutlinedInput-notchedOutline': { borderColor: '#233554' },
//                 '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#64FFDA' },
//                 '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#64FFDA' },
//               }
//             }}
//             InputLabelProps={{ style: { color: '#8892B0' } }}
//           />

//           <Grid container alignItems="center" justifyContent="space-between">
//             <Grid item>
//               <FormControlLabel
//                 control={
//                   <Checkbox
//                     name="rememberMe"
//                     checked={formData.rememberMe}
//                     onChange={handleChange}
//                     sx={{
//                       color: '#64FFDA',
//                       '&.Mui-checked': { color: '#64FFDA' },
//                     }}
//                   />
//                 }
//                 label={<Typography sx={{ color: '#8892B0' }}>Remember me</Typography>}
//               />
//             </Grid>
//             <Grid item>
//               <Link href="/forget-password" variant="body2" sx={{
//                 color: '#64FFDA',
//                 textDecoration: 'none',
//                 '&:hover': { textDecoration: 'underline' },
//               }}>
//                 Forgot Password?
//               </Link>
//             </Grid>
//           </Grid>

//           <LoginButton
//             type="submit"
//             fullWidth
//             variant="contained"
//             disabled={loading}
//             size="large"
//           >
//             {loading ? (
//               <CircularProgress size={24} sx={{ color: '#FFFFFF' }} />
//             ) : (
//               'Sign In'
//             )}
//           </LoginButton>
//         </form>
//       </StyledPaper>
//     </Box>
//   );
// };

// export default Login;

// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import {
//   Box, Typography, TextField, Button, Paper, Grid, Link,
//   InputAdornment, IconButton, FormControlLabel, Checkbox, CircularProgress
// } from '@mui/material';
// import {
//   Email as EmailIcon, Lock as LockIcon,
//   Visibility, VisibilityOff
// } from '@mui/icons-material';
// import { styled, keyframes } from '@mui/material/styles';
// import { useAuth } from '../contexts/AuthContext';

// // Styled Components
// const StyledPaper = styled(Paper)(({ theme }) => ({
//   padding: theme.spacing(4),
//   maxWidth: 400,
//   margin: 'auto',
//   marginTop: theme.spacing(8),
//   backgroundColor: 'rgba(10, 25, 47, 0.3)',
//   backdropFilter: 'blur(20px) saturate(180%)',
//   WebkitBackdropFilter: 'blur(20px) saturate(180%)',
//   color: '#E6F1FF',
//   borderRadius: '16px',
//   border: '1px solid rgba(100, 255, 218, 0.2)',
//   boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
// }));

// const LogoTitle = styled(Typography)(() => ({
//   color: '#64FFDA',
//   fontWeight: 700,
//   textAlign: 'center',
//   marginBottom: '8px',
// }));

// const Subtitle = styled(Typography)(() => ({
//   color: '#CCD6F6',
//   textAlign: 'center',
//   marginBottom: '32px',
// }));

// const LoginButton = styled(Button)(() => ({
//   marginTop: '24px',
//   padding: '12px',
//   backgroundColor: '#1E4B5A',
//   color: '#FFFFFF',
//   borderRadius: '8px',
//   textTransform: 'none',
//   fontSize: '1rem',
//   fontWeight: 500,
//   transition: 'all 0.3s ease',
//   '&:hover': {
//     backgroundColor: '#64FFDA',
//     color: '#0A192F',
//     transform: 'translateY(-2px)',
//     boxShadow: '0 4px 12px rgba(100, 255, 218, 0.2)',
//   },
// }));

// const gradientShift = keyframes`
//   0% {
//     background-position: 0% 50%;
//   }
//   50% {
//     background-position: 100% 50%;
//   }
//   100% {
//     background-position: 0% 50%;
//   }
// `;

// const NatureBackground = styled(Box)(() => ({
//   position: 'fixed',
//   top: 0,
//   left: 0,
//   width: '100%',
//   height: '100%',
//   zIndex: -1,
//   background: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #4facfe 75%, #00f2fe 100%)',
//   backgroundSize: '400% 400%',
//   animation: `${gradientShift} 15s ease infinite`,
//   '&::before': {
//     content: '""',
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     width: '100%',
//     height: '100%',
//     background: 'radial-gradient(circle at 20% 50%, rgba(100, 255, 218, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(118, 75, 162, 0.3) 0%, transparent 50%)',
//   },
//   '&::after': {
//     content: '""',
//     position: 'absolute',
//     bottom: 0,
//     right: 0,
//     width: '40%',
//     height: '40%',
//     backgroundImage: 'radial-gradient(circle at 70% 80%, rgba(100, 255, 218, 0.2) 0%, transparent 50%)',
//   },
// }));

// const Login = () => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     username: '',
//     password: '',
//     rememberMe: false
//   });

//   const { loginWithEmail } = useAuth();
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   useEffect(() => {
//     const remembered = localStorage.getItem('rememberedUsername');
//     if (remembered) {
//       setFormData(prev => ({
//         ...prev,
//         username: remembered,
//         rememberMe: true
//       }));
//     }
//   }, []);

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value
//     }));
//   };

//   const handleTogglePassword = () => {
//     setShowPassword(!showPassword);
//   };

//   // Healthcare mock users for development
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');

//     const { username, password, rememberMe } = formData;
    
//     if (!username || !password) {
//       setError('Username and password are required');
//       return;
//     }

//     try {
//       setLoading(true);

//       // Option 1: Use Firebase authentication (recommended for production)
//       try {
//         // Use email format (assuming username is email)
//         await loginWithEmail(username, password);
//         // Navigation is handled inside loginWithEmail
        
//         if (rememberMe) {
//           localStorage.setItem('rememberedUsername', username);
//         } else {
//           localStorage.removeItem('rememberedUsername');
//         }
        
//       } catch (firebaseError) {
//         setError(firebaseError.message || 'Failed to sign in with Firebase. Please check your credentials.');
//       }

//     } catch (err) {
//       setError('Login failed. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Box sx={{
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center',
//       minHeight: '100vh',
//       width: '100vw',
//       boxSizing: 'border-box',
//       padding: '20px',
//       position: 'relative',
//       overflow: 'hidden',
//     }}>
//       <NatureBackground />
//       <StyledPaper elevation={0}>
//         <Box sx={{ textAlign: 'center', mb: 2 }}>
//           <LogoTitle variant="h4">HEALTHCARE LOGIN</LogoTitle>
//           <Subtitle variant="h4">SPMonitor</Subtitle>
//         </Box>

//         {error && (
//           <Box sx={{
//             backgroundColor: 'rgba(255, 80, 80, 0.2)',
//             color: '#FF5050',
//             p: 2,
//             mb: 3,
//             borderRadius: 1,
//             textAlign: 'center',
//             border: '1px solid rgba(255, 80, 80, 0.3)',
//           }}>
//             {error}
//           </Box>
//         )}

//         <form onSubmit={handleSubmit}>
//           <TextField
//             fullWidth
//             label="Email"
//             name="username"
//             value={formData.username}
//             onChange={handleChange}
//             margin="normal"
//             variant="outlined"
//             required
//             InputProps={{
//               startAdornment: (
//                 <InputAdornment position="start">
//                   <EmailIcon sx={{ color: '#64FFDA' }} />
//                 </InputAdornment>
//               ),
//               sx: {
//                 color: '#E6F1FF',
//                 borderRadius: '8px',
//                 '& .MuiOutlinedInput-notchedOutline': { borderColor: '#233554' },
//                 '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#64FFDA' },
//                 '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#64FFDA' },
//               }
//             }}
//             InputLabelProps={{ style: { color: '#8892B0' } }}
//             helperText=""
//           />

//           <TextField
//             fullWidth
//             label="Password"
//             name="password"
//             type={showPassword ? 'text' : 'password'}
//             value={formData.password}
//             onChange={handleChange}
//             margin="normal"
//             variant="outlined"
//             required
//             InputProps={{
//               startAdornment: (
//                 <InputAdornment position="start">
//                   <LockIcon sx={{ color: '#64FFDA' }} />
//                 </InputAdornment>
//               ),
//               endAdornment: (
//                 <InputAdornment position="end">
//                   <IconButton onClick={handleTogglePassword} edge="end" sx={{ color: '#64FFDA' }}>
//                     {showPassword ? <VisibilityOff /> : <Visibility />}
//                   </IconButton>
//                 </InputAdornment>
//               ),
//               sx: {
//                 color: '#E6F1FF',
//                 borderRadius: '8px',
//                 '& .MuiOutlinedInput-notchedOutline': { borderColor: '#233554' },
//                 '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#64FFDA' },
//                 '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#64FFDA' },
//               }
//             }}
//             InputLabelProps={{ style: { color: '#8892B0' } }}
//             helperText=""
//           />

//           <Grid container alignItems="center" justifyContent="space-between">
//             <Grid item>
//               <FormControlLabel
//                 control={
//                   <Checkbox
//                     name="rememberMe"
//                     checked={formData.rememberMe}
//                     onChange={handleChange}
//                     sx={{
//                       color: '#64FFDA',
//                       '&.Mui-checked': { color: '#64FFDA' },
//                     }}
//                   />
//                 }
//                 label={<Typography sx={{ color: '#8892B0' }}>Remember me</Typography>}
//               />
//             </Grid>
//             <Grid item>
//               <Link href="/forget-password" variant="body2" sx={{
//                 color: '#64FFDA',
//                 textDecoration: 'none',
//                 '&:hover': { textDecoration: 'underline' },
//               }}>
//                 Forgot Password?
//               </Link>
//             </Grid>
//           </Grid>

//           <LoginButton
//             type="submit"
//             fullWidth
//             variant="contained"
//             disabled={loading}
//             size="large"
//           >
//             {loading ? (
//               <CircularProgress size={24} sx={{ color: '#FFFFFF' }} />
//             ) : (
//               'Sign In'
//             )}
//           </LoginButton>

//         </form>
//       </StyledPaper>
//     </Box>
//   );
// };

// export default Login;


import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Typography, TextField, Button, Paper, Grid, Link,
  InputAdornment, IconButton, FormControlLabel, Checkbox, CircularProgress,
  Alert
} from '@mui/material';
import {
  Person as PersonIcon, Lock as LockIcon,
  Visibility, VisibilityOff
} from '@mui/icons-material';
import { styled, keyframes } from '@mui/material/styles';
import { useAuth } from '../contexts/AuthContext';

// Styled Components (keep your existing styles)
const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  maxWidth: 400,
  margin: 'auto',
  marginTop: theme.spacing(8),
  backgroundColor: 'rgba(10, 25, 47, 0.3)',
  backdropFilter: 'blur(20px) saturate(180%)',
  WebkitBackdropFilter: 'blur(20px) saturate(180%)',
  color: '#E6F1FF',
  borderRadius: '16px',
  border: '1px solid rgba(100, 255, 218, 0.2)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
}));

const LogoTitle = styled(Typography)(() => ({
  color: '#64FFDA',
  fontWeight: 700,
  textAlign: 'center',
  marginBottom: '8px',
}));

const Subtitle = styled(Typography)(() => ({
  color: '#CCD6F6',
  textAlign: 'center',
  marginBottom: '32px',
}));

const LoginButton = styled(Button)(() => ({
  marginTop: '24px',
  padding: '12px',
  backgroundColor: '#1E4B5A',
  color: '#FFFFFF',
  borderRadius: '8px',
  textTransform: 'none',
  fontSize: '1rem',
  fontWeight: 500,
  transition: 'all 0.3s ease',
  '&:hover': {
    backgroundColor: '#64FFDA',
    color: '#0A192F',
    transform: 'translateY(-2px)',
    boxShadow: '0 4px 12px rgba(100, 255, 218, 0.2)',
  },
}));

const gradientShift = keyframes`
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
`;

const NatureBackground = styled(Box)(() => ({
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  zIndex: -1,
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #4facfe 75%, #00f2fe 100%)',
  backgroundSize: '400% 400%',
  animation: `${gradientShift} 15s ease infinite`,
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'radial-gradient(circle at 20% 50%, rgba(100, 255, 218, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(118, 75, 162, 0.3) 0%, transparent 50%)',
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: '40%',
    height: '40%',
    backgroundImage: 'radial-gradient(circle at 70% 80%, rgba(100, 255, 218, 0.2) 0%, transparent 50%)',
  },
}));

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '', // Changed from email to username
    password: '',
    rememberMe: false
  });

  const { loginWithUsername, loading } = useAuth(); // Updated function name
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  useEffect(() => {
    const remembered = localStorage.getItem('rememberedUsername');
    if (remembered) {
      setFormData(prev => ({
        ...prev,
        username: remembered,
        rememberMe: true
      }));
    }
    
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleTogglePassword = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const { username, password, rememberMe } = formData;
    
    if (!username || !password) {
      setError('Username and password are required');
      return;
    }

    try {
      // Use the new loginWithUsername function
      await loginWithUsername(username, password);
      
      if (rememberMe) {
        localStorage.setItem('rememberedUsername', username);
      } else {
        localStorage.removeItem('rememberedUsername');
      }
      
    } catch (err) {
      console.error('Login error:', err);
      setError(err.message || 'Login failed. Please check your credentials.');
    }
  };

  return (
    <Box sx={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      width: '100vw',
      boxSizing: 'border-box',
      padding: '20px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <NatureBackground />
      <StyledPaper elevation={0}>
        <Box sx={{ textAlign: 'center', mb: 2 }}>
          <LogoTitle variant="h4">HEALTHCARE LOGIN</LogoTitle>
          <Subtitle variant="h4">SPMonitor</Subtitle>
          {info && (
            <Alert severity="info" sx={{ mt: 2, backgroundColor: 'rgba(100, 255, 218, 0.1)' }}>
              {info}
            </Alert>
          )}
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            margin="normal"
            variant="outlined"
            required
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonIcon sx={{ color: '#64FFDA' }} />
                </InputAdornment>
              ),
              sx: {
                color: '#E6F1FF',
                borderRadius: '8px',
                '& .MuiOutlinedInput-notchedOutline': { borderColor: '#233554' },
                '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#64FFDA' },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#64FFDA' },
              }
            }}
            InputLabelProps={{ style: { color: '#8892B0' } }}
            placeholder="Enter username"
          />

          <TextField
            fullWidth
            label="Password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            value={formData.password}
            onChange={handleChange}
            margin="normal"
            variant="outlined"
            required
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon sx={{ color: '#64FFDA' }} />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={handleTogglePassword} edge="end" sx={{ color: '#64FFDA' }}>
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
              sx: {
                color: '#E6F1FF',
                borderRadius: '8px',
                '& .MuiOutlinedInput-notchedOutline': { borderColor: '#233554' },
                '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#64FFDA' },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#64FFDA' },
              }
            }}
            InputLabelProps={{ style: { color: '#8892B0' } }}
            placeholder="Enter password"
          />

          <Grid container alignItems="center" justifyContent="space-between">
            <Grid item>
              <FormControlLabel
                control={
                  <Checkbox
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                    sx={{
                      color: '#64FFDA',
                      '&.Mui-checked': { color: '#64FFDA' },
                    }}
                  />
                }
                label={<Typography sx={{ color: '#8892B0' }}>Remember me</Typography>}
              />
            </Grid>
            <Grid item>
              <Link href="/forget-password" variant="body2" sx={{
                color: '#64FFDA',
                textDecoration: 'none',
                '&:hover': { textDecoration: 'underline' },
              }}>
                Forgot Password?
              </Link>
            </Grid>
          </Grid>

          <LoginButton
            type="submit"
            fullWidth
            variant="contained"
            disabled={loading}
            size="large"
          >
            {loading ? (
              <CircularProgress size={24} sx={{ color: '#FFFFFF' }} />
            ) : (
              'Sign In'
            )}
          </LoginButton>

        </form>
      </StyledPaper>
    </Box>
  );
};

export default Login;