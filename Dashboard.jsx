import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Avatar,
  Stack,
  Divider,
  List,
  ListItem,
  ListItemText,
  LinearProgress,
  Chip,
  Button,
  Grid,
  Paper,
  IconButton,
  Badge,
  CircularProgress
} from '@mui/material';
import {
  Emergency as EmergencyIcon,
  LocalHospital as HospitalIcon,
  People as PeopleIcon,
  AirlineSeatReclineExtra as AmbulanceIcon,
  TrendingUp as TrendingUpIcon,
  AccessTime as AccessTimeIcon,
  LocationOn as LocationIcon,
  Phone as PhoneIcon,
  Favorite as HeartIcon,
  MonitorHeart as MonitorIcon,
  TrendingDown as TrendingDownIcon,
  Refresh as RefreshIcon,
  Notifications as NotificationsIcon,
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

// Stat card component for emergency system
const StatCard = ({ title, value, icon, color, subtitle, onClick }) => (
  <Card 
    sx={{ 
      minWidth: 100, 
      borderLeft: `4px solid ${color}`,
      borderRadius: 10,
      cursor: onClick ? 'pointer' : 'default',
      transition: 'all 0.2s',
      '&:hover': onClick ? {
        transform: 'translateY(-4px)',
        boxShadow: `0 8px 16px ${color}33`
      } : {}
    }}
    onClick={onClick}
  >
    <CardContent>
      <Box display="flex" alignItems="center" justifyContent="space-between">
        <Box>
          <Typography variant="subtitle2" color="text.secondary">{title}</Typography>
          <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 0.5 }}>{value}</Typography>
          {subtitle && (
            <Typography variant="caption" color="text.secondary">
              {subtitle}
            </Typography>
          )}
        </Box>
        <Avatar sx={{ bgcolor: `${color}20`, color, width: 56, height: 56 }}>
          {icon}
        </Avatar>
      </Box>
    </CardContent>
  </Card>
);

// Emergency alert card
const EmergencyAlertCard = ({ emergency }) => (
  <Paper 
    elevation={0}
    sx={{ 
      p: 2, 
      mb: 2, 
      borderLeft: `6px solid ${emergency.priority === 'high' ? '#FF3B30' : emergency.priority === 'medium' ? '#FFA726' : '#4CAF50'}`,
      backgroundColor: emergency.priority === 'high' ? '#FFEBEE' : '#FFF8E1',
      borderRadius: 2
    }}
  >
    <Box display="flex" justifyContent="space-between" alignItems="flex-start">
      <Box>
        <Typography variant="subtitle1" fontWeight="bold">
          {emergency.patientName}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {emergency.location.address}
        </Typography>
        <Box display="flex" alignItems="center" gap={1} mt={1}>
          <Chip 
            icon={<AccessTimeIcon />}
            label={`${emergency.timeAgo}`}
            size="small"
            variant="outlined"
          />
          <Chip 
            label={emergency.priority.toUpperCase()}
            size="small"
            sx={{ 
              backgroundColor: emergency.priority === 'high' ? '#FF3B30' : emergency.priority === 'medium' ? '#FFA726' : '#4CAF50',
              color: 'white',
              fontWeight: 'bold'
            }}
          />
        </Box>
      </Box>
      <Box>
        <Button 
          variant="contained" 
          size="small"
          startIcon={<EmergencyIcon />}
          sx={{ 
            backgroundColor: '#FF3B30',
            '&:hover': { backgroundColor: '#D32F2F' }
          }}
        >
          Respond
        </Button>
      </Box>
    </Box>
  </Paper>
);

// Vital signs card
const VitalSignsCard = ({ title, value, unit, icon, color, status }) => (
  <Card sx={{ height: '100%' }}>
    <CardContent>
      <Box display="flex" alignItems="center" justifyContent="space-between" mb={1}>
        <Typography variant="subtitle2" color="text.secondary">{title}</Typography>
        <Avatar sx={{ bgcolor: `${color}20`, color, width: 32, height: 32 }}>
          {icon}
        </Avatar>
      </Box>
      <Typography variant="h3" fontWeight="bold">
        {value}
        <Typography component="span" variant="h6" color="text.secondary">
          {unit}
        </Typography>
      </Typography>
      <Box display="flex" alignItems="center" mt={1}>
        {status === 'high' ? (
          <>
            <TrendingUpIcon sx={{ color: '#FF3B30', mr: 0.5 }} />
            <Typography variant="caption" color="#FF3B30">High</Typography>
          </>
        ) : status === 'low' ? (
          <>
            <TrendingDownIcon sx={{ color: '#2196F3', mr: 0.5 }} />
            <Typography variant="caption" color="#2196F3">Low</Typography>
          </>
        ) : (
          <>
            <CheckCircleIcon sx={{ color: '#4CAF50', mr: 0.5 }} />
            <Typography variant="caption" color="#4CAF50">Normal</Typography>
          </>
        )}
      </Box>
    </CardContent>
  </Card>
);

const Dashboard = () => {
  const [userRole, setUserRole] = useState('DOCTOR');
  const [emergencyStats, setEmergencyStats] = useState({
    activeEmergencies: 0,
    totalPatients: 0,
    availableAmbulances: 0,
    responseTime: 0,
    hospitals: 0,
    staffOnline: 0
  });

  const [activeEmergencies, setActiveEmergencies] = useState([]);
  const [recentPatients, setRecentPatients] = useState([]);
  const [hospitalStatus, setHospitalStatus] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Get user role from localStorage
    const role = localStorage.getItem('userRole') || 'DOCTOR';
    setUserRole(role.toUpperCase());
    
    // Simulate data loading
    setTimeout(() => {
      // Emergency statistics
      setEmergencyStats({
        activeEmergencies: 8,
        totalPatients: 342,
        availableAmbulances: 5,
        responseTime: 12,
        hospitals: 15,
        staffOnline: 24
      });

      // Active emergencies
      setActiveEmergencies([
        {
          id: 'ER001',
          patientName: 'Fatma Makame',
          location: { address: 'Stone Town, Zanzibar' },
          priority: 'high',
          timeAgo: '10 mins ago',
          vitals: { bp: '140/90', glucose: 145 }
        },
        
      ]);

      // Recent patients with vitals
      setRecentPatients([
        { id: 1, name: 'Fatma Makame', glucose: 145, bp: '140/90', hr: 187, status: 'critical' },
        { id: 2, name: 'Juma Khamis', glucose: 125, bp: '120/80', hr: 92, status: 'stable' },
        { id: 3, name: 'Khadija Juma', glucose: 142, bp: '130/85', hr: 88, status: 'monitoring' },
        { id: 4, name: 'Ali Hassan', glucose: 138, bp: '135/88', hr: 95, status: 'stable' }
      ]);

      // Hospital status
      setHospitalStatus([
        { name: 'Mnazi Mmoja', availableBeds: 45, totalBeds: 150, ambulances: '3/5' },
        { name: 'Kivunge', availableBeds: 28, totalBeds: 80, ambulances: '2/3' },
        { name: 'Mkokotoni', availableBeds: 15, totalBeds: 50, ambulances: '1/2' }
      ]);

      setIsLoading(false);
    }, 1000);
  }, []);

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1000);
  };

  const handleViewAllEmergencies = () => {
    navigate('/emergencies/active');
  };

  const handleViewAllPatients = () => {
    navigate('/patients');
  };

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="80vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ px: 3, py: 3, backgroundColor: '#f5f7fa', minHeight: '100vh' }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" fontWeight="bold" color="#0C1E3E">
            Emergency Dashboard
          </Typography>
          <Typography variant="subtitle1" color="#666">
            Patient Emergency Management
          </Typography>
        </Box>
      </Box>

      {/* Emergency Statistics */}
      <Grid container spacing={2} mb={4}>
        <Grid item xs={12} sm={6} md={4} lg={3} xl={2}>
          <StatCard 
            title="Active Emergencies"
            value={emergencyStats.activeEmergencies}
            icon={<EmergencyIcon />}
            color="#FF3B30"
            subtitle="High: 3, Medium: 3, Low: 2"
            onClick={() => handleViewAllEmergencies()}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3} xl={2}>
          <StatCard 
            title="Total Patients"
            value={emergencyStats.totalPatients}
            icon={<PeopleIcon />}
            color="#00B894"
            subtitle="Active monitoring: 42"
            onClick={() => handleViewAllPatients()}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3} xl={2}>
          <StatCard 
            title="Available Ambulances"
            value={emergencyStats.availableAmbulances}
            icon={<AmbulanceIcon />}
            color="#0984E3"
            subtitle={`Total: ${emergencyStats.hospitals * 3}`}
            onClick={() => handleViewAllPatients()}
          />
        </Grid>
        {/* <Grid item xs={12} sm={6} md={4} lg={3} xl={2}>
          <StatCard 
            title="Avg. Response Time"
            value={`${emergencyStats.responseTime}`}
            icon={<AccessTimeIcon />}
            color="#FD79A8"
            subtitle="minutes"
          />
        </Grid> */}
        <Grid item xs={12} sm={6} md={4} lg={3} xl={2}>
          <StatCard 
            title="Hospitals"
            value={emergencyStats.hospitals}
            icon={<HospitalIcon />}
            color="#6C5CE7"
            subtitle="Across Zanzibar"
            onClick={() => handleViewAllPatients()}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3} xl={2}>
          <StatCard 
            title="Staff Online"
            value={emergencyStats.staffOnline}
            icon={<PeopleIcon />}
            color="#00CEC9"
            subtitle="Doctors: 8, Drivers: 6"
            onClick={() => handleViewAllPatients()}
          />
        </Grid>
      </Grid>

      {/* Main Content Area */}
      <Grid container spacing={3}>
        {/* Left Column - Emergencies */}
        <Grid item xs={12} lg={8} xl={8}>
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6" fontWeight="bold">
                  🚨 Active Emergencies
                </Typography>
                <Button 
                  variant="outlined" 
                  size="small"
                  onClick={handleViewAllEmergencies}
                >
                  View All
                </Button>
              </Box>
              <Divider sx={{ mb: 2 }} />
              {activeEmergencies.length > 0 ? (
                activeEmergencies.map((emergency) => (
                  <EmergencyAlertCard key={emergency.id} emergency={emergency} />
                ))
              ) : (
                <Typography textAlign="center" color="text.secondary" py={4}>
                  No active emergencies
                </Typography>
              )}
            </CardContent>
          </Card>

          {/* Recent Patients Grid */}
          <Card>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6" fontWeight="bold">
                  Recent Patients
                </Typography>
                <Button 
                  variant="outlined" 
                  size="small"
                  onClick={handleViewAllPatients}
                >
                  View All
                </Button>
              </Box>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                {recentPatients.map((patient) => (
                  <Grid item xs={12} sm={6} md={6} key={patient.id}>
                    <Paper 
                      elevation={0}
                      sx={{ 
                        p: 2, 
                        border: '1px solid #e0e0e0',
                        borderRadius: 2,
                        '&:hover': {
                          boxShadow: 2,
                          borderColor: '#64FFDA'
                        }
                      }}
                    >
                      <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={1.5}>
                        <Typography variant="subtitle1" fontWeight="bold">
                          {patient.name}
                        </Typography>
                        <Chip 
                          label={patient.status}
                          size="small"
                          icon={patient.status === 'critical' ? <WarningIcon /> : <CheckCircleIcon />}
                          sx={{ 
                            backgroundColor: patient.status === 'critical' ? '#FFEBEE' : 
                                            patient.status === 'stable' ? '#E8F5E9' : '#FFF8E1',
                            color: patient.status === 'critical' ? '#D32F2F' : 
                                  patient.status === 'stable' ? '#2E7D32' : '#F57C00'
                          }}
                        />
                      </Box>
                      <Grid container spacing={1.5} mb={1.5}>
                        <Grid item xs={6}>
                          <Typography variant="caption" color="text.secondary">Glucose</Typography>
                          <Chip 
                            label={`${patient.glucose} mg/dL`}
                            size="small"
                            sx={{ 
                              backgroundColor: patient.glucose > 140 ? '#FFEBEE' : '#E8F5E9',
                              color: patient.glucose > 140 ? '#D32F2F' : '#2E7D32',
                              width: '100%',
                              justifyContent: 'flex-start'
                            }}
                          />
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="caption" color="text.secondary">Blood Pressure</Typography>
                          <Typography variant="body2" fontWeight="medium">{patient.bp}</Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="caption" color="text.secondary">Heart Rate</Typography>
                          <Chip 
                            label={`${patient.hr} bpm`}
                            size="small"
                            sx={{ 
                              backgroundColor: patient.hr > 100 ? '#FFEBEE' : '#E8F5E9',
                              color: patient.hr > 100 ? '#D32F2F' : '#2E7D32',
                              width: '100%',
                              justifyContent: 'flex-start'
                            }}
                          />
                        </Grid>
                      </Grid>
                      <Button 
                        size="small" 
                        variant="outlined" 
                        fullWidth
                        onClick={() => navigate(`/patients/${patient.id}`)}
                      >
                        View Details
                      </Button>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Right Column - Vital Signs & Hospital Status */}
        <Grid item xs={12} lg={4} xl={4}>
          {/* Vital Signs Overview */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" mb={2}>
                📈 Average Vital Signs
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <VitalSignsCard 
                    title="Blood Glucose"
                    value="142"
                    unit="mg/dL"
                    icon={<MonitorIcon />}
                    color="#FF3B30"
                    status="high"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <VitalSignsCard 
                    title="Blood Pressure"
                    value="135"
                    unit="/85"
                    icon={<HeartIcon />}
                    color="#2196F3"
                    status="normal"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <VitalSignsCard 
                    title="Heart Rate"
                    value="92"
                    unit="bpm"
                    icon={<TrendingUpIcon />}
                    color="#4CAF50"
                    status="normal"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <VitalSignsCard 
                    title="SpO2 Level"
                    value="96"
                    unit="%"
                    icon={<TrendingUpIcon />}
                    color="#9C27B0"
                    status="normal"
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Hospital Status */}
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" mb={2}>
                🏥 Hospital Status
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <List>
                {hospitalStatus.map((hospital, index) => (
                  <React.Fragment key={index}>
                    <ListItem alignItems="flex-start">
                      <Box sx={{ width: '100%' }}>
                        <Box display="flex" justifyContent="space-between" alignItems="center">
                          <Typography fontWeight="medium">{hospital.name}</Typography>
                          <Chip 
                            label={hospital.ambulances}
                            size="small"
                            icon={<AmbulanceIcon />}
                          />
                        </Box>
                        <Box mt={1}>
                          <Typography variant="body2" color="text.secondary" mb={0.5}>
                            Bed Availability
                          </Typography>
                          <Box display="flex" alignItems="center" gap={2}>
                            <Typography variant="body2">
                              {hospital.availableBeds}/{hospital.totalBeds}
                            </Typography>
                            <Box sx={{ flex: 1 }}>
                              <LinearProgress 
                                variant="determinate" 
                                value={(hospital.availableBeds / hospital.totalBeds) * 100} 
                                sx={{ height: 8, borderRadius: 4 }}
                              />
                            </Box>
                          </Box>
                        </Box>
                      </Box>
                    </ListItem>
                    {index < hospitalStatus.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card sx={{ mt: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" mb={2}>
                ⚡ Quick Actions
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                {userRole === 'CAREGIVER' && (
                  <Grid item xs={12}>
                    <Button
                      fullWidth
                      variant="contained"
                      startIcon={<EmergencyIcon />}
                      sx={{ 
                        backgroundColor: '#FF3B30',
                        '&:hover': { backgroundColor: '#D32F2F' },
                        py: 1.5
                      }}
                      onClick={() => navigate('/emergency/request')}
                    >
                      Request Emergency
                    </Button>
                  </Grid>
                )}
                {userRole === 'DOCTOR' && (
                  <>
                    <Grid item xs={6}>
                      <Button
                        fullWidth
                        variant="outlined"
                        startIcon={<PeopleIcon />}
                        onClick={() => navigate('/patients/my-patients')}
                      >
                        My Patients
                      </Button>
                    </Grid>
                    <Grid item xs={6}>
                      <Button
                        fullWidth
                        variant="outlined"
                        startIcon={<EmergencyIcon />}
                        onClick={() => navigate('/emergencies/active')}
                      >
                        View Emergencies
                      </Button>
                    </Grid>
                  </>
                )}
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<HospitalIcon />}
                    onClick={() => navigate('/hospitals/list')}
                  >
                    Hospitals
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<PhoneIcon />}
                    onClick={() => navigate('/contacts')}
                  >
                    Contacts
                  </Button>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;