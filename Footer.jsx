import React from 'react';
import { Box, styled } from '@mui/material';

const FooterContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2, 3),
  backgroundColor: 'rgba(12, 30, 62, 0.95)',
  color: 'white',
  borderTop: '1px solid rgba(255, 255, 255, 0.1)',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  fontSize: '0.875rem',
  marginTop: 'auto',
  
  '& a': {
    color: '#00E5FF',
    textDecoration: 'none',
    '&:hover': {
      textDecoration: 'underline',
    },
  },
}));

const StatusIndicator = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: 1,
  padding: '4px 12px',
  backgroundColor: 'rgba(0, 229, 255, 0.2)',
  borderRadius: '20px',
  border: '1px solid rgba(0, 229, 255, 0.3)',
}));

const BlinkingDot = styled(Box)({
  width: 8,
  height: 8,
  borderRadius: '50%',
  backgroundColor: '#00E5FF',
  animation: 'blink 1.5s infinite',
  
  '@keyframes blink': {
    '0%, 100%': { opacity: 1 },
    '50%': { opacity: 0.3 },
  },
});

const Footer = () => {
  return (
    <FooterContainer>
      <Box>
        <strong>Zanzibar Patient Emergency Management System</strong>
        <Box sx={{ fontSize: '0.75rem', opacity: 0.8, mt: 0.5 }}>
          © {new Date().getFullYear()} Ministry of Health Zanzibar. 
          For emergencies call: <strong>114</strong>
        </Box>
      </Box>
      <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
        <Box component="a" href="/privacy">Privacy Policy</Box>
        <Box component="a" href="/terms">Terms of Service</Box>
        <Box component="a" href="/help">Help Center</Box>
        <StatusIndicator>
          <BlinkingDot />
          <Box sx={{ fontSize: '0.75rem' }}>System Active</Box>
        </StatusIndicator>
      </Box>
    </FooterContainer>
  );
};

export default Footer;