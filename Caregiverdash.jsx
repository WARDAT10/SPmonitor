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
  ListItemText,
  IconButton,
  Badge
} from '@mui/material';
import {
  LocalHospital as HospitalIcon,
  AirlineSeatReclineExtra as AmbulanceIcon,
  People as PeopleIcon,
  Person as PersonIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  AccessTime as AccessTimeIcon,
  Emergency as EmergencyIcon,
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon,
  DirectionsCar as CarIcon,
  MedicalServices as MedicalIcon,
  LocalPolice as PoliceIcon,
  Hotel as BedIcon,
  Refresh as RefreshIcon,
  Star as StarIcon,
  Map as MapIcon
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

// Hospital card component
const HospitalCard = ({ hospital }) => (
  <Paper 
    elevation={0}
    sx={{ 
      p: 2,
      border: '1px solid #e0e0e0',
      borderRadius: 2,
      '&:hover': {
        boxShadow: 2,
        borderColor: '#4CAF50'
      }
    }}
  >
    <Box display="flex" alignItems="flex-start" gap={2} mb={2}>
      <Avatar sx={{ bgcolor: '#4CAF50' }}>
        <HospitalIcon />
      </Avatar>
      <Box flex={1}>
        <Typography variant="subtitle1" fontWeight="bold">
          {hospital.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          <LocationIcon sx={{ fontSize: 14, verticalAlign: 'middle', mr: 0.5 }} />
          {hospital.location}
        </Typography>
        {hospital.distance && (
          <Typography variant="caption" color="text.secondary">
            {hospital.distance} km away
          </Typography>
        )}
      </Box>
      <Chip 
        label={hospital.rating || '4.5'}
        size="small"
        icon={<StarIcon />}
        sx={{ bgcolor: '#FFF8E1' }}
      />
    </Box>
    
    <Grid container spacing={1} mb={2}>
      <Grid item xs={6}>
        <Typography variant="caption" color="text.secondary">Available Beds</Typography>
        <Typography variant="body2" fontWeight="medium" color={hospital.availableBeds < 10 ? '#D32F2F' : '#2E7D32'}>
          {hospital.availableBeds}
        </Typography>
      </Grid>
      <Grid item xs={6}>
        <Typography variant="caption" color="text.secondary">Ambulances</Typography>
        <Typography variant="body2" fontWeight="medium">
          {hospital.ambulances}
        </Typography>
      </Grid>
      <Grid item xs={6}>
        <Typography variant="caption" color="text.secondary">Doctors</Typography>
        <Typography variant="body2" fontWeight="medium">
          {hospital.doctors}
        </Typography>
      </Grid>
      <Grid item xs={6}>
        <Typography variant="caption" color="text.secondary">Wait Time</Typography>
        <Typography variant="body2" fontWeight="medium">
          {hospital.waitTime}
        </Typography>
      </Grid>
    </Grid>
    
    <Button 
      fullWidth 
      variant="outlined" 
      size="small"
      startIcon={<PhoneIcon />}
    >
      Contact
    </Button>
  </Paper>
);

// Ambulance card component
const AmbulanceCard = ({ ambulance }) => (
  <Paper 
    elevation={0}
    sx={{ 
      p: 1.5,
      border: '1px solid #e0e0e0',
      borderRadius: 2,
      backgroundColor: ambulance.status === 'Available' ? '#E8F5E9' : '#FFF8E1'
    }}
  >
    <Box display="flex" alignItems="center" gap={1.5}>
      <Avatar sx={{ 
        bgcolor: ambulance.status === 'Available' ? '#4CAF50' : '#FFA726',
        width: 40,
        height: 40
      }}>
        <AmbulanceIcon />
      </Avatar>
      <Box flex={1}>
        <Typography variant="body2" fontWeight="medium">
          {ambulance.id}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Driver: {ambulance.driver}
        </Typography>
      </Box>
      <Chip 
        label={ambulance.status}
        size="small"
        sx={{ 
          backgroundColor: ambulance.status === 'Available' ? '#4CAF50' : '#FFA726',
          color: 'white'
        }}
      />
    </Box>
    {ambulance.location && (
      <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
        <LocationIcon sx={{ fontSize: 12, verticalAlign: 'middle', mr: 0.5 }} />
        {ambulance.location}
      </Typography>
    )}
  </Paper>
);

// Doctor card component
const DoctorCard = ({ doctor }) => (
  <Paper 
    elevation={0}
    sx={{ 
      p: 1.5,
      border: '1px solid #e0e0e0',
      borderRadius: 2
    }}
  >
    <Box display="flex" alignItems="center" gap={1.5}>
      <Avatar sx={{ width: 40, height: 40 }}>
        {doctor.name.charAt(0)}
      </Avatar>
      <Box flex={1}>
        <Typography variant="body2" fontWeight="medium">
          Dr. {doctor.name}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {doctor.specialization}
        </Typography>
      </Box>
      <Chip 
        label={doctor.availability}
        size="small"
        sx={{ 
          backgroundColor: doctor.availability === 'Available' ? '#E8F5E9' : '#FFF8E1',
          color: doctor.availability === 'Available' ? '#2E7D32' : '#F57C00'
        }}
      />
    </Box>
    <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
      {doctor.hospital}
    </Typography>
  </Paper>
);

const CaregiverDashboard = () => {
  const [stats, setStats] = useState({
    nearbyHospitals: 0,
    availableAmbulances: 0,
    availableDoctors: 0,
    emergencyContacts: 0
  });

  const [hospitals, setHospitals] = useState([]);
  const [ambulances, setAmbulances] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [emergencyContacts, setEmergencyContacts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate data loading
    setTimeout(() => {
      setStats({
        nearbyHospitals: 8,
        availableAmbulances: 12,
        availableDoctors: 24,
        emergencyContacts: 5
      });

      setHospitals([
        { 
          id: 1, 
          name: 'Mnazi Mmoja Hospital', 
          location: 'Stone Town, Zanzibar',
          availableBeds: 18,
          ambulances: '4 available',
          doctors: 12,
          waitTime: '15-30 min',
          rating: 4.5,
          distance: 2.5
        },
        { 
          id: 2, 
          name: 'Kivunge Hospital', 
          location: 'Kivunge, North Region',
          availableBeds: 8,
          ambulances: '2 available',
          doctors: 6,
          waitTime: '45-60 min',
          rating: 4.2,
          distance: 8.3
        },
        { 
          id: 3, 
          name: 'Mkokotoni Hospital', 
          location: 'Mkokotoni, North West',
          availableBeds: 5,
          ambulances: '1 available',
          doctors: 4,
          waitTime: '30-45 min',
          rating: 4.0,
          distance: 12.7
        },
        { 
          id: 4, 
          name: 'Chake Chake Hospital', 
          location: 'Chake Chake, Pemba',
          availableBeds: 22,
          ambulances: '3 available',
          doctors: 8,
          waitTime: '20-40 min',
          rating: 4.3,
          distance: 25.4
        }
      ]);

      setAmbulances([
        { id: 'AMB-001', driver: 'Ali Said', status: 'Available', location: 'Stone Town' },
        { id: 'AMB-002', driver: 'Juma Hassan', status: 'Available', location: 'Michenzani' },
        { id: 'AMB-003', driver: 'Khamis Ali', status: 'On Call', location: 'Kwa Wazee' },
        { id: 'AMB-004', driver: 'Fatma Omar', status: 'Available', location: 'Mbuyuni' },
        { id: 'AMB-005', driver: 'Salim Juma', status: 'Maintenance', location: 'Garage' }
      ]);

      setDoctors([
        { id: 1, name: 'Ahmed Ali', specialization: 'Emergency Medicine', hospital: 'Mnazi Mmoja', availability: 'Available' },
        { id: 2, name: 'Fatma Hassan', specialization: 'Cardiology', hospital: 'Mnazi Mmoja', availability: 'Available' },
        { id: 3, name: 'Juma Said', specialization: 'General Medicine', hospital: 'Kivunge', availability: 'Available' },
        { id: 4, name: 'Khadija Omar', specialization: 'Pediatrics', hospital: 'Mnazi Mmoja', availability: 'In Surgery' },
        { id: 5, name: 'Ali Salim', specialization: 'Orthopedics', hospital: 'Mkokotoni', availability: 'Available' }
      ]);

      setEmergencyContacts([
        { id: 1, name: 'Emergency Police', number: '112', icon: <PoliceIcon />, color: '#1976D2' },
        { id: 2, name: 'Ambulance Service', number: '115', icon: <AmbulanceIcon />, color: '#FF3B30' },
        { id: 3, name: 'Fire Department', number: '114', icon: <WarningIcon />, color: '#FF9800' },
        { id: 4, name: 'Poison Control', number: '117', icon: <MedicalIcon />, color: '#9C27B0' },
        { id: 5, name: 'Hospital Direct', number: '024-223-000', icon: <HospitalIcon />, color: '#4CAF50' }
      ]);

      setIsLoading(false);
    }, 1000);
  }, []);

  const handleEmergencyRequest = () => {
    navigate('/emergency/request');
  };

  const handleViewHospitals = () => {
    navigate('/hospitals/map');
  };

  const handleViewAmbulances = () => {
    navigate('/ambulances/track');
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
            Caregiver Dashboard
          </Typography>
          <Typography variant="subtitle1" color="#666">
            Emergency Resources & Support Services
          </Typography>
        </Box>
        <Button
          variant="contained"
          color="error"
          startIcon={<EmergencyIcon />}
          sx={{ 
            backgroundColor: '#FF3B30',
            '&:hover': { backgroundColor: '#D32F2F' }
          }}
          onClick={handleEmergencyRequest}
        >
          Request Emergency
        </Button>
      </Box>

      {/* Statistics */}
      <Grid container spacing={2} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Nearby Hospitals"
            value={stats.nearbyHospitals}
            icon={<HospitalIcon />}
            color="#4CAF50"
            subtitle="Within 30km radius"
            onClick={handleViewHospitals}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Available Ambulances"
            value={stats.availableAmbulances}
            icon={<AmbulanceIcon />}
            color="#2196F3"
            subtitle="Ready for dispatch"
            onClick={handleViewAmbulances}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Available Doctors"
            value={stats.availableDoctors}
            icon={<PersonIcon />}
            color="#9C27B0"
            subtitle="Emergency specialists"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Emergency Contacts"
            value={stats.emergencyContacts}
            icon={<PhoneIcon />}
            color="#FF9800"
            subtitle="Quick dial numbers"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Left Column - Hospitals & Ambulances */}
        <Grid item xs={12} lg={8}>
          {/* Nearby Hospitals */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6" fontWeight="bold">
                  🏥 Nearby Hospitals
                </Typography>
                <Button 
                  variant="outlined" 
                  size="small"
                  startIcon={<MapIcon />}
                  onClick={handleViewHospitals}
                >
                  View on Map
                </Button>
              </Box>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                {hospitals.map((hospital) => (
                  <Grid item xs={12} sm={6} key={hospital.id}>
                    <HospitalCard hospital={hospital} />
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>

          {/* Ambulance Status */}
          <Card>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6" fontWeight="bold">
                  🚑 Ambulance Status
                </Typography>
                <Button 
                  variant="outlined" 
                  size="small"
                  onClick={handleViewAmbulances}
                >
                  Track All
                </Button>
              </Box>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                {ambulances.map((ambulance) => (
                  <Grid item xs={12} sm={6} md={4} key={ambulance.id}>
                    <AmbulanceCard ambulance={ambulance} />
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Right Column - Doctors, Contacts & Quick Actions */}
        <Grid item xs={12} lg={4}>
          {/* Available Doctors */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" mb={2}>
                👨‍⚕️ Available Doctors
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <List sx={{ maxHeight: 300, overflow: 'auto' }}>
                {doctors.map((doctor) => (
                  <React.Fragment key={doctor.id}>
                    <ListItem>
                      <DoctorCard doctor={doctor} />
                    </ListItem>
                    <Divider />
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>

          {/* Emergency Contacts */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" mb={2}>
                📞 Emergency Contacts
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={1}>
                {emergencyContacts.map((contact) => (
                  <Grid item xs={12} key={contact.id}>
                    <Paper 
                      elevation={0}
                      sx={{ 
                        p: 1.5,
                        border: `1px solid ${contact.color}33`,
                        borderRadius: 2,
                        backgroundColor: `${contact.color}10`
                      }}
                    >
                      <Box display="flex" alignItems="center" gap={2}>
                        <Avatar sx={{ bgcolor: contact.color, width: 40, height: 40 }}>
                          {contact.icon}
                        </Avatar>
                        <Box flex={1}>
                          <Typography variant="body2" fontWeight="medium">
                            {contact.name}
                          </Typography>
                          <Typography variant="h6" fontWeight="bold" color={contact.color}>
                            {contact.number}
                          </Typography>
                        </Box>
                        <IconButton 
                          size="small" 
                          sx={{ color: contact.color }}
                          onClick={() => window.open(`tel:${contact.number}`)}
                        >
                          <PhoneIcon />
                        </IconButton>
                      </Box>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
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
                    color="error"
                    startIcon={<EmergencyIcon />}
                    sx={{ py: 1.5 }}
                    onClick={handleEmergencyRequest}
                  >
                    Emergency Assistance
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<HospitalIcon />}
                    onClick={() => navigate('/hospitals/find')}
                  >
                    Find Hospital
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<AmbulanceIcon />}
                    onClick={() => navigate('/ambulances/request')}
                  >
                    Call Ambulance
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<PersonIcon />}
                    onClick={() => navigate('/doctors/find')}
                  >
                    Find Doctor
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<MedicalIcon />}
                    onClick={() => navigate('/medications')}
                  >
                    Medication Info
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

export default CaregiverDashboard;