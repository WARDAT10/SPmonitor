import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Avatar,
  Grid,
  Button,
  Paper,
  Chip,
  Divider,
  LinearProgress,
  List,
  ListItem,
  IconButton
} from '@mui/material';
import {
  Emergency as EmergencyIcon,
  LocalHospital as HospitalIcon,
  People as PeopleIcon,
  AirlineSeatReclineExtra as AmbulanceIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  AccessTime as AccessTimeIcon,
  MonitorHeart as MonitorIcon,
  Favorite as HeartIcon,
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon,
  Person as PersonIcon,
  Medication as MedicationIcon,
  Assignment as AssignmentIcon,
  Refresh as RefreshIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { CircularProgress } from '@mui/material';

// Stat card component
const StatCard = ({ title, value, icon, color, subtitle, onClick }) => (
  <Card 
    sx={{ 
      minWidth: 100,
      borderLeft: `4px solid ${color}`,
      borderRadius: 2,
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

// Patient card component
const PatientCard = ({ patient, onClick }) => (
  <Paper 
    elevation={0}
    sx={{ 
      p: 2,
      border: '1px solid #e0e0e0',
      borderRadius: 2,
      cursor: 'pointer',
      '&:hover': {
        boxShadow: 2,
        borderColor: '#2196F3',
        backgroundColor: '#f5f9ff'
      }
    }}
    onClick={() => onClick(patient.id)}
  >
    <Box display="flex" alignItems="center" gap={2} mb={2}>
      <Avatar sx={{ bgcolor: '#2196F3' }}>
        <PersonIcon />
      </Avatar>
      <Box flex={1}>
        <Typography variant="subtitle1" fontWeight="bold">
          {patient.name}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          ID: {patient.id} • Age: {patient.age}
        </Typography>
      </Box>
      <Chip 
        label={patient.status}
        size="small"
        icon={patient.status === 'Critical' ? <WarningIcon /> : <CheckCircleIcon />}
        sx={{ 
          backgroundColor: patient.status === 'Critical' ? '#FFEBEE' : 
                          patient.status === 'Stable' ? '#E8F5E9' : '#FFF8E1',
          color: patient.status === 'Critical' ? '#D32F2F' : 
                patient.status === 'Stable' ? '#2E7D32' : '#F57C00'
        }}
      />
    </Box>
    
    <Grid container spacing={1} mb={2}>
      <Grid item xs={6}>
        <Typography variant="caption" color="text.secondary">Glucose</Typography>
        <Typography variant="body2" fontWeight="medium" color={patient.glucose > 140 ? '#D32F2F' : '#2E7D32'}>
          {patient.glucose} mg/dL
        </Typography>
      </Grid>
      <Grid item xs={6}>
        <Typography variant="caption" color="text.secondary">Blood Pressure</Typography>
        <Typography variant="body2" fontWeight="medium">{patient.bp}</Typography>
      </Grid>
      <Grid item xs={6}>
        <Typography variant="caption" color="text.secondary">Heart Rate</Typography>
        <Typography variant="body2" fontWeight="medium" color={patient.heartRate > 100 ? '#D32F2F' : '#2E7D32'}>
          {patient.heartRate} bpm
        </Typography>
      </Grid>
      <Grid item xs={6}>
        <Typography variant="caption" color="text.secondary">Last Check</Typography>
        <Typography variant="body2" fontWeight="medium">{patient.lastCheck}</Typography>
      </Grid>
    </Grid>
    
    <Box display="flex" gap={1}>
      {patient.conditions.map((condition, idx) => (
        <Chip key={idx} label={condition} size="small" variant="outlined" />
      ))}
    </Box>
  </Paper>
);

// Emergency card component
const EmergencyCard = ({ emergency }) => (
  <Paper 
    elevation={0}
    sx={{ 
      p: 2, 
      mb: 2,
      borderLeft: `6px solid ${emergency.priority === 'High' ? '#FF3B30' : emergency.priority === 'Medium' ? '#FFA726' : '#4CAF50'}`,
      backgroundColor: emergency.priority === 'High' ? '#FFEBEE' : '#FFF8E1',
      borderRadius: 2
    }}
  >
    <Box display="flex" justifyContent="space-between" alignItems="flex-start">
      <Box flex={1}>
        <Typography variant="subtitle1" fontWeight="bold">
          {emergency.patientName}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {emergency.location}
        </Typography>
        <Box display="flex" alignItems="center" gap={1} mt={1}>
          <Chip 
            icon={<AccessTimeIcon />}
            label={`${emergency.timeAgo}`}
            size="small"
            variant="outlined"
          />
          <Chip 
            label={emergency.priority}
            size="small"
            sx={{ 
              backgroundColor: emergency.priority === 'High' ? '#FF3B30' : emergency.priority === 'Medium' ? '#FFA726' : '#4CAF50',
              color: 'white',
              fontWeight: 'bold'
            }}
          />
          <Chip 
            label={`BP: ${emergency.vitals.bp}`}
            size="small"
            variant="outlined"
          />
        </Box>
      </Box>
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
  </Paper>
);

const DoctorDashboard = () => {
  const [stats, setStats] = useState({
    totalPatients: 0,
    activeEmergencies: 0,
    patientsToday: 0,
    avgResponseTime: 0
  });

  const [patients, setPatients] = useState([]);
  const [emergencies, setEmergencies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate data loading
    setTimeout(() => {
      setStats({
        totalPatients: 156,
        activeEmergencies: 8,
        patientsToday: 24,
        avgResponseTime: 12
      });

      setPatients([
        { id: 1, name: 'Fatma Makame', age: 58, glucose: 145, bp: '140/90', heartRate: 187, status: 'Critical', lastCheck: '10 min ago', conditions: ['Diabetes', 'Hypertension'] },
        { id: 2, name: 'Juma Khamis', age: 45, glucose: 125, bp: '120/80', heartRate: 92, status: 'Stable', lastCheck: '1 hour ago', conditions: ['Diabetes'] },
        { id: 3, name: 'Khadija Juma', age: 62, glucose: 142, bp: '130/85', heartRate: 88, status: 'Monitoring', lastCheck: '45 min ago', conditions: ['Hypertension'] },
        { id: 4, name: 'Ali Hassan', age: 51, glucose: 138, bp: '135/88', heartRate: 95, status: 'Stable', lastCheck: '2 hours ago', conditions: ['Diabetes'] },
        { id: 5, name: 'Asha Salim', age: 67, glucose: 160, bp: '150/95', heartRate: 110, status: 'Critical', lastCheck: '5 min ago', conditions: ['Diabetes', 'Hypertension', 'Cardiac'] },
        { id: 6, name: 'Omar Said', age: 49, glucose: 118, bp: '118/78', heartRate: 82, status: 'Stable', lastCheck: '3 hours ago', conditions: ['Pre-diabetes'] }
      ]);

      setEmergencies([
        { id: 'ER001', patientName: 'Fatma Makame', location: 'Stone Town', priority: 'High', timeAgo: '10 mins ago', vitals: { bp: '140/90', glucose: 145 } },
        { id: 'ER002', patientName: 'Asha Salim', location: 'Michenzani', priority: 'High', timeAgo: '25 mins ago', vitals: { bp: '150/95', glucose: 160 } },
        { id: 'ER003', patientName: 'Mohammed Ali', location: 'Kwa Wazee', priority: 'Medium', timeAgo: '1 hour ago', vitals: { bp: '130/85', glucose: 132 } }
      ]);

      setIsLoading(false);
    }, 1000);
  }, []);

  const handleViewPatient = (patientId) => {
    navigate(`/patients/${patientId}`);
  };

  const handleViewAllPatients = () => {
    navigate('/patients/my-patients');
  };

  const handleViewAllEmergencies = () => {
    navigate('/emergencies/active');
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
            Doctor Dashboard
          </Typography>
          <Typography variant="subtitle1" color="#666">
            Patient Management & Emergency Response
          </Typography>
        </Box>
        <Box display="flex" gap={2}>
          <Button
            variant="outlined"
            startIcon={<AssignmentIcon />}
            onClick={() => navigate('/appointments')}
          >
            Appointments
          </Button>
          <Button
            variant="outlined"
            startIcon={<MedicationIcon />}
            onClick={() => navigate('/prescriptions')}
          >
            Prescriptions
          </Button>
        </Box>
      </Box>

      {/* Statistics */}
      <Grid container spacing={2} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Total Patients"
            value={stats.totalPatients}
            icon={<PeopleIcon />}
            color="#2196F3"
            subtitle="Under care"
            onClick={handleViewAllPatients}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Active Emergencies"
            value={stats.activeEmergencies}
            icon={<EmergencyIcon />}
            color="#FF3B30"
            subtitle="Require attention"
            onClick={handleViewAllEmergencies}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Patients Today"
            value={stats.patientsToday}
            icon={<PersonIcon />}
            color="#4CAF50"
            subtitle="Scheduled appointments"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Avg Response Time"
            value={`${stats.avgResponseTime}m`}
            icon={<AccessTimeIcon />}
            color="#9C27B0"
            subtitle="Emergency response"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Left Column - Patients & Emergencies */}
        <Grid item xs={12} lg={8}>
          {/* Active Emergencies */}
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
              {emergencies.length > 0 ? (
                emergencies.map((emergency) => (
                  <EmergencyCard key={emergency.id} emergency={emergency} />
                ))
              ) : (
                <Typography textAlign="center" color="text.secondary" py={4}>
                  No active emergencies
                </Typography>
              )}
            </CardContent>
          </Card>

          {/* My Patients */}
          <Card>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6" fontWeight="bold">
                  👥 My Patients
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
                {patients.map((patient) => (
                  <Grid item xs={12} sm={6} md={6} key={patient.id}>
                    <PatientCard 
                      patient={patient}
                      onClick={handleViewPatient}
                    />
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Right Column - Quick Stats & Actions */}
        <Grid item xs={12} lg={4}>
          {/* Vital Stats Overview */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" mb={2}>
                📊 Vital Statistics
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <List>
                <ListItem>
                  <Box sx={{ width: '100%' }}>
                    <Typography variant="body2" color="text.secondary" mb={0.5}>
                      High Glucose Patients
                    </Typography>
                    <Box display="flex" alignItems="center" gap={2}>
                      <Typography variant="h6" color="#D32F2F">18</Typography>
                      <Box sx={{ flex: 1 }}>
                        <LinearProgress 
                          variant="determinate" 
                          value={35} 
                          sx={{ 
                            height: 8, 
                            borderRadius: 4,
                            backgroundColor: '#FFCDD2',
                            '& .MuiLinearProgress-bar': {
                              backgroundColor: '#D32F2F'
                            }
                          }}
                        />
                      </Box>
                    </Box>
                  </Box>
                </ListItem>
                <Divider />
                <ListItem>
                  <Box sx={{ width: '100%' }}>
                    <Typography variant="body2" color="text.secondary" mb={0.5}>
                      Hypertension Cases
                    </Typography>
                    <Box display="flex" alignItems="center" gap={2}>
                      <Typography variant="h6" color="#1976D2">42</Typography>
                      <Box sx={{ flex: 1 }}>
                        <LinearProgress 
                          variant="determinate" 
                          value={65} 
                          sx={{ 
                            height: 8, 
                            borderRadius: 4,
                            backgroundColor: '#BBDEFB',
                            '& .MuiLinearProgress-bar': {
                              backgroundColor: '#1976D2'
                            }
                          }}
                        />
                      </Box>
                    </Box>
                  </Box>
                </ListItem>
                <Divider />
                <ListItem>
                  <Box sx={{ width: '100%' }}>
                    <Typography variant="body2" color="text.secondary" mb={0.5}>
                      Critical Patients
                    </Typography>
                    <Box display="flex" alignItems="center" gap={2}>
                      <Typography variant="h6" color="#FF3B30">8</Typography>
                      <Box sx={{ flex: 1 }}>
                        <LinearProgress 
                          variant="determinate" 
                          value={15} 
                          sx={{ 
                            height: 8, 
                            borderRadius: 4,
                            backgroundColor: '#FFCDD2',
                            '& .MuiLinearProgress-bar': {
                              backgroundColor: '#FF3B30'
                            }
                          }}
                        />
                      </Box>
                    </Box>
                  </Box>
                </ListItem>
              </List>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" mb={2}>
                ⚡ Quick Actions
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Button
                    fullWidth
                    variant="contained"
                    startIcon={<AssignmentIcon />}
                    sx={{ py: 1.5 }}
                    onClick={() => navigate('/appointments/schedule')}
                  >
                    Schedule Appointment
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<MedicationIcon />}
                    onClick={() => navigate('/prescriptions/new')}
                  >
                    New Prescription
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<EmergencyIcon />}
                    onClick={() => navigate('/emergencies/respond')}
                  >
                    Respond to Emergency
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<PeopleIcon />}
                    onClick={() => navigate('/patients/add')}
                  >
                    Add Patient
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<HospitalIcon />}
                    onClick={() => navigate('/reports')}
                  >
                    View Reports
                  </Button>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Upcoming Appointments */}
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" mb={2}>
                📅 Upcoming Appointments
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <List>
                <ListItem>
                  <Box sx={{ width: '100%' }}>
                    <Typography fontWeight="medium">Fatma Makame</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Today • 10:30 AM • Follow-up
                    </Typography>
                  </Box>
                </ListItem>
                <Divider />
                <ListItem>
                  <Box sx={{ width: '100%' }}>
                    <Typography fontWeight="medium">Juma Khamis</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Today • 2:00 PM • Glucose Check
                    </Typography>
                  </Box>
                </ListItem>
                <Divider />
                <ListItem>
                  <Box sx={{ width: '100%' }}>
                    <Typography fontWeight="medium">Khadija Juma</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Tomorrow • 9:00 AM • BP Monitoring
                    </Typography>
                  </Box>
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DoctorDashboard;