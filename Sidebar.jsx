// import React, { useState, useEffect } from 'react';
// import { NavLink, useLocation } from 'react-router-dom';
// import {
//   List,
//   ListItem,
//   ListItemIcon,
//   ListItemText,
//   Collapse,
//   Typography,
//   Box,
//   Drawer,
//   styled,
//   Chip,
//   Badge,
// } from '@mui/material';
// import {
//   ExpandLess,
//   ExpandMore,
//   Dashboard as DashboardIcon,
//   LocalHospital as HospitalIcon,
//   Emergency as EmergencyIcon,
//   People as PeopleIcon,
//   AirlineSeatReclineExtra as AmbulanceIcon,
//   Person as PersonIcon,
//   BarChart as AnalyticsIcon,
//   Settings as SettingsIcon,
//   Map as MapIcon,
//   Assignment as AssignmentIcon,
//   History as HistoryIcon,
//   MedicalServices as MedicalIcon,
//   Favorite as HeartIcon,
//   MonitorHeart as MonitorIcon,
//   LocationOn as LocationIcon,
//   Notifications as NotificationsIcon,
//   ContactPhone as ContactIcon,
//   Timeline as TimelineIcon,
//   AdminPanelSettings as AdminIcon,
// } from '@mui/icons-material';

// const drawerWidth = 240;

// const StyledDrawer = styled(Drawer)({
//   width: drawerWidth,
//   flexShrink: 0,
//   '& .MuiDrawer-paper': {
//     width: drawerWidth,
//     boxSizing: 'border-box',
//     backgroundColor: '#0C1E3E',
//     color: '#E6F1FF',
//     borderRight: '1px solid #1E3A5F',
//   },
// });

// const StyledNavLink = styled(NavLink)(({ theme }) => ({
//   textDecoration: 'none',
//   color: '#CCD6F6',
//   display: 'block',
//   borderRadius: '8px',
//   margin: '2px 4px',
//   '&.active': {
//     backgroundColor: '#1A3A6F',
//     '& .MuiListItemIcon-root': { color: '#00E5FF' },
//     '& .MuiListItemText-primary': { 
//       color: '#00E5FF', 
//       fontWeight: '600',
//     },
//     '& .MuiSvgIcon-root': { color: '#00E5FF' },
//   },
//   '&:hover': {
//     backgroundColor: '#1A3A6F',
//     '& .MuiListItemIcon-root': { color: '#00E5FF' },
//   },
// }));

// const StyledListItemIcon = styled(ListItemIcon)({
//   color: '#94A3D3',
//   minWidth: '36px',
//   justifyContent: 'center',
// });

// const EmergencyBadge = styled(Badge)({
//   '& .MuiBadge-badge': {
//     backgroundColor: '#FF3B30',
//     color: 'white',
//     right: 10,
//     top: 10,
//     fontSize: '0.7rem',
//     height: 18,
//     minWidth: 18,
//   },
// });

// const Sidebar = () => {
//   const [openSections, setOpenSections] = useState({});
//   const [userRole, setUserRole] = useState(null);
//   const [emergencyCount, setEmergencyCount] = useState(0);
//   const location = useLocation();

//   useEffect(() => {
//     const role = localStorage.getItem('userRole') || 'CAREGIVER';
//     setUserRole(role.toUpperCase());
//     setEmergencyCount(3);
//   }, []);

//   const toggleSection = (section) => {
//     setOpenSections((prev) => ({
//       ...prev,
//       [section]: !prev[section]
//     }));
//   };

//   if (!userRole) return null;

//   // Role-based permissions
//   const isAdmin = userRole === 'ADMIN';
//   const isHospitalAdmin = userRole === 'HOSPITAL_ADMIN';
//   const isDoctor = userRole === 'DOCTOR';
//   const isCaregiver = userRole === 'CAREGIVER';

//   // Navigation sections configuration
//   const sections = [
//     {
//       id: 'hospitals',
//       show: isAdmin || isHospitalAdmin || isDoctor || isCaregiver,
//       icon: <HospitalIcon />,
//       title: 'Hospitals',
//       items: [
//         { to: '/hospitals/map', icon: <MapIcon fontSize="small" />, text: 'Hospital Map', show: isCaregiver || isAdmin },
//         { to: '/hospitals/list', icon: <AssignmentIcon fontSize="small" />, text: 'Hospital Directory', show: true },
//         { to: '/hospitals/my-hospital', icon: <MedicalIcon fontSize="small" />, text: 'My Hospital', show: isDoctor || isAdmin },
//         { to: '/hospitals/manage', icon: <SettingsIcon fontSize="small" />, text: 'Manage Hospitals', show: isAdmin },
//       ],
//     },
//     {
//       id: 'patients',
//       show: isAdmin || isDoctor || isCaregiver,
//       icon: <PeopleIcon />,
//       title: 'Patients',
//       items: [
//         { to: '/patients/my-patients', icon: <HeartIcon fontSize="small" />, text: 'My Patients', show: isDoctor || isAdmin },
//         { to: '/patients/my-patient', icon: <PersonIcon fontSize="small" />, text: 'My Patient', show: isCaregiver },
//         { to: '/patients/vitals', icon: <MonitorIcon fontSize="small" />, text: 'Vitals Monitor', show: isDoctor || isCaregiver || isAdmin },
//         { to: '/patients/history', icon: <HistoryIcon fontSize="small" />, text: 'Medical History', show: isDoctor || isCaregiver || isAdmin },
//         { to: '/patients/all', icon: <PeopleIcon fontSize="small" />, text: 'All Patients', show: isAdmin },
//       ],
//     },
//     {
//       id: 'emergencies',
//       show: isAdmin || isHospitalAdmin || isDoctor || isCaregiver,
//       icon: emergencyCount > 0 ? (
//         <EmergencyBadge badgeContent={emergencyCount}>
//           <EmergencyIcon />
//         </EmergencyBadge>
//       ) : <EmergencyIcon />,
//       title: 'Emergencies',
//       items: [
//         { to: '/emergency/request', icon: <EmergencyIcon fontSize="small" />, text: 'Request Emergency', show: isCaregiver },
//         { to: '/emergency/quick-request', icon: <EmergencyIcon fontSize="small" />, text: 'Quick Emergency', show: isCaregiver },
//         { to: '/emergencies/active', icon: <EmergencyIcon fontSize="small" />, text: 'Active Emergencies', show: isAdmin || isHospitalAdmin || isDoctor },
//         { to: '/emergencies/history', icon: <HistoryIcon fontSize="small" />, text: 'Emergency History', show: isAdmin || isHospitalAdmin || isDoctor },
//         { to: '/emergencies/dispatch', icon: <LocationIcon fontSize="small" />, text: 'Dispatch Center', show: isAdmin || isHospitalAdmin },
//         { to: '/emergencies/manage', icon: <SettingsIcon fontSize="small" />, text: 'Manage Emergencies', show: isAdmin },
//       ],
//     },
//     {
//       id: 'ambulances',
//       show: isAdmin || isHospitalAdmin,
//       icon: <AmbulanceIcon />,
//       title: 'Ambulances',
//       items: [
//         { to: '/ambulances/track', icon: <LocationIcon fontSize="small" />, text: 'Track Ambulances', show: true },
//         { to: '/ambulances/manage', icon: <AssignmentIcon fontSize="small" />, text: 'Manage Ambulances', show: true },
//         { to: '/ambulances/drivers', icon: <PersonIcon fontSize="small" />, text: 'Ambulance Drivers', show: isAdmin },
//         { to: '/ambulances/assignments', icon: <AssignmentIcon fontSize="small" />, text: 'Assignments', show: isAdmin },
//       ],
//     },
//     {
//       id: 'analytics',
//       show: isAdmin || isHospitalAdmin || isDoctor,
//       icon: <AnalyticsIcon />,
//       title: 'Analytics',
//       items: [
//         { to: '/analytics/emergency-stats', icon: <EmergencyIcon fontSize="small" />, text: 'Emergency Statistics', show: true },
//         { to: '/analytics/patient-stats', icon: <PeopleIcon fontSize="small" />, text: 'Patient Statistics', show: true },
//         { to: '/analytics/hospital-performance', icon: <HospitalIcon fontSize="small" />, text: 'Hospital Performance', show: isAdmin || isHospitalAdmin },
//         { to: '/analytics/system-analytics', icon: <TimelineIcon fontSize="small" />, text: 'System Analytics', show: isAdmin },
//       ],
//     },
//     {
//       id: 'notifications',
//       show: isAdmin || isHospitalAdmin || isDoctor || isCaregiver,
//       icon: <NotificationsIcon />,
//       title: 'Notifications',
//       items: [
//         { to: '/notifications/alerts', icon: <EmergencyIcon fontSize="small" />, text: 'Alerts', show: true },
//         { to: '/notifications/messages', icon: <ContactIcon fontSize="small" />, text: 'Messages', show: true },
//         { to: '/notifications/system', icon: <SettingsIcon fontSize="small" />, text: 'System Notifications', show: isAdmin },
//       ],
//     },
//     {
//       id: 'settings',
//       show: isAdmin || isHospitalAdmin,
//       icon: <SettingsIcon />,
//       title: 'Settings',
//       items: [
//         { to: '/settings/users', icon: <PeopleIcon fontSize="small" />, text: 'User Management', show: isAdmin },
//         { to: '/settings/roles', icon: <AdminIcon fontSize="small" />, text: 'Role Management', show: isAdmin },
//         { to: '/settings/hospitals', icon: <HospitalIcon fontSize="small" />, text: 'Hospital Settings', show: isAdmin || isHospitalAdmin },
//         { to: '/settings/system', icon: <SettingsIcon fontSize="small" />, text: 'System Settings', show: true },
//         { to: '/settings/profile', icon: <PersonIcon fontSize="small" />, text: 'My Profile', show: true },
//       ],
//     },
//   ];

//   return (
//     <StyledDrawer variant="permanent">
//       {/* Header */}
//       <Box sx={{ 
//         p: 2, 
//         borderBottom: '1px solid #1E3A5F',
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//       }}>
//         <StyledNavLink to="/dashboard">
//           <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//             <EmergencyIcon sx={{ color: '#FF3B30', fontSize: 28 }} />
//             <Typography
//               variant="h6"
//               sx={{
//                 color: '#FFFFFF',
//                 fontWeight: '700',
//                 fontSize: '1.1rem',
//                 background: 'linear-gradient(45deg, #00E5FF, #00B8D4)',
//                 WebkitBackgroundClip: 'text',
//                 WebkitTextFillColor: 'transparent',
//               }}
//             >
//               Emergency
//             </Typography>
//           </Box>
//         </StyledNavLink>
//       </Box>

//       {/* Main Navigation */}
//       <List component="nav" sx={{ p: 1 }}>
//         {sections.map((section) => (
//           section.show && (
//             <React.Fragment key={section.id}>
//               <Box sx={{ cursor: 'pointer' }} onClick={() => toggleSection(section.id)}>
//                 <ListItem button sx={{ py: 1, px: 2 }}>
//                   <StyledListItemIcon>
//                     {section.icon}
//                   </StyledListItemIcon>
//                   <ListItemText 
//                     primary={section.title} 
//                     primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 500 }}
//                   />
//                   {openSections[section.id] ? 
//                     <ExpandLess sx={{ color: '#94A3D3', fontSize: 20 }} /> : 
//                     <ExpandMore sx={{ color: '#94A3D3', fontSize: 20 }} />
//                   }
//                 </ListItem>
//               </Box>
//               <Collapse in={openSections[section.id]} timeout="auto" unmountOnExit>
//                 <List component="div" disablePadding>
//                   {section.items.map((item) => (
//                     item.show && (
//                       <StyledNavLink key={item.to} to={item.to}>
//                         <ListItem button sx={{ pl: 4, py: 0.75 }}>
//                           <ListItemIcon sx={{ minWidth: 36 }}>
//                             {item.icon}
//                           </ListItemIcon>
//                           <ListItemText 
//                             primary={item.text} 
//                             primaryTypographyProps={{ fontSize: '0.85rem' }}
//                           />
//                         </ListItem>
//                       </StyledNavLink>
//                     )
//                   ))}
//                 </List>
//               </Collapse>
//             </React.Fragment>
//           )
//         ))}

//         {/* Admin Panel (Admin only) */}
//         {isAdmin && (
//           <StyledNavLink to="/admin-panel">
//             <ListItem button sx={{ py: 1, px: 2, mt: 1 }}>
//               <StyledListItemIcon>
//                 <AdminIcon sx={{ color: '#FFD700' }} />
//               </StyledListItemIcon>
//               <ListItemText 
//                 primary="Admin Panel" 
//                 primaryTypographyProps={{ 
//                   fontSize: '0.9rem', 
//                   fontWeight: 'bold',
//                   color: '#FFD700'
//                 }}
//               />
//             </ListItem>
//           </StyledNavLink>
//         )}
//       </List>

//       {/* Footer - Quick Emergency Button for Caregivers */}
//       {isCaregiver && (
//         <Box sx={{ p: 2, mt: 'auto', borderTop: '1px solid #1E3A5F' }}>
//           <StyledNavLink to="/emergency/quick-request">
//             <ListItem 
//               button 
//               sx={{ 
//                 backgroundColor: '#FF3B30',
//                 color: 'white',
//                 borderRadius: 2,
//                 py: 1.5,
//                 '&:hover': {
//                   backgroundColor: '#FF6B6B',
//                 },
//               }}
//             >
//               <EmergencyIcon sx={{ mr: 1 }} />
//               <ListItemText 
//                 primary="QUICK EMERGENCY" 
//                 primaryTypographyProps={{ 
//                   fontSize: '0.85rem',
//                   fontWeight: 'bold',
//                 }}
//               />
//             </ListItem>
//           </StyledNavLink>
//         </Box>
//       )}
//     </StyledDrawer>
//   );
// };

// export default Sidebar;

import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Collapse,
  Typography,
  Box,
  Drawer,
  styled,
  Chip,
  Badge,
} from '@mui/material';
import {
  ExpandLess,
  ExpandMore,
  Dashboard as DashboardIcon,
  LocalHospital as HospitalIcon,
  Emergency as EmergencyIcon,
  People as PeopleIcon,
  AirlineSeatReclineExtra as AmbulanceIcon,
  Person as PersonIcon,
  BarChart as AnalyticsIcon,
  Settings as SettingsIcon,
  Map as MapIcon,
  Assignment as AssignmentIcon,
  History as HistoryIcon,
  MedicalServices as MedicalIcon,
  Favorite as HeartIcon,
  MonitorHeart as MonitorIcon,
  LocationOn as LocationIcon,
  Notifications as NotificationsIcon,
  ContactPhone as ContactIcon,
  Timeline as TimelineIcon,
  AdminPanelSettings as AdminIcon,
} from '@mui/icons-material';

const drawerWidth = 240;

const StyledDrawer = styled(Drawer)({
  width: drawerWidth,
  flexShrink: 0,
  '& .MuiDrawer-paper': {
    width: drawerWidth,
    boxSizing: 'border-box',
    backgroundColor: '#0C1E3E',
    color: '#E6F1FF',
    borderRight: '1px solid #1E3A5F',
  },
});

const StyledNavLink = styled(NavLink)(({ theme }) => ({
  textDecoration: 'none',
  color: '#CCD6F6',
  display: 'block',
  borderRadius: '8px',
  margin: '2px 4px',
  '&.active': {
    backgroundColor: '#1A3A6F',
    '& .MuiListItemIcon-root': { color: '#00E5FF' },
    '& .MuiListItemText-primary': { 
      color: '#00E5FF', 
      fontWeight: '600',
    },
    '& .MuiSvgIcon-root': { color: '#00E5FF' },
  },
  '&:hover': {
    backgroundColor: '#1A3A6F',
    '& .MuiListItemIcon-root': { color: '#00E5FF' },
  },
}));

const StyledListItemIcon = styled(ListItemIcon)({
  color: '#94A3D3',
  minWidth: '36px',
  justifyContent: 'center',
});

const EmergencyBadge = styled(Badge)({
  '& .MuiBadge-badge': {
    backgroundColor: '#FF3B30',
    color: 'white',
    right: 10,
    top: 10,
    fontSize: '0.7rem',
    height: 18,
    minWidth: 18,
  },
});

const Sidebar = () => {
  const [openSections, setOpenSections] = useState({});
  const [userRole, setUserRole] = useState(null);
  const [emergencyCount, setEmergencyCount] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const role = localStorage.getItem('userRole') || 'CAREGIVER';
    setUserRole(role.toUpperCase());
    setEmergencyCount(3);
  }, []);

  const toggleSection = (section) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  if (!userRole) return null;

  // Role-based permissions - Only three roles
  const isAdmin = userRole === 'ADMIN';
  const isDoctor = userRole === 'DOCTOR';
  const isCaregiver = userRole === 'CAREGIVER';

  // Navigation sections configuration
  const sections = [
    {
      id: 'hospitals',
      show: isAdmin || isDoctor || isCaregiver,
      icon: <HospitalIcon />,
      title: 'Hospitals',
      items: [
        { to: '/hospitals/map', icon: <MapIcon fontSize="small" />, text: 'Hospital List', show: isCaregiver || isAdmin },
        { to: '/hospitals/my-hospital', icon: <MedicalIcon fontSize="small" />, text: 'My Hospital', show: isDoctor || isAdmin },
        { to: '/hospitals/manage', icon: <SettingsIcon fontSize="small" />, text: 'Manage Hospitals', show: isAdmin },
      ],
    },
    {
      id: 'patients',
      show: isAdmin || isDoctor || isCaregiver,
      icon: <PeopleIcon />,
      title: 'Patients',
      items: [
        { to: '/patients/my-patients', icon: <HeartIcon fontSize="small" />, text: 'Patients List', show: isDoctor || isAdmin },
        { to: '/patients/my-patient', icon: <PersonIcon fontSize="small" />, text: 'Patient Details', show: isCaregiver },
        { to: '/patients/vitals', icon: <MonitorIcon fontSize="small" />, text: 'Vitals Monitor', show: isDoctor || isAdmin },
        { to: '/patients/history', icon: <HistoryIcon fontSize="small" />, text: 'Medical History', show: isDoctor || isAdmin },
        { to: '/patients/all', icon: <PeopleIcon fontSize="small" />, text: 'All Patients', show: isAdmin },
      ],
    },
    {
      id: 'emergencies',
      show: isAdmin || isDoctor || isCaregiver,
      icon : <EmergencyIcon />,
      title: 'Emergencies',
      items: [
        { to: '/emergency/quick-request', icon: <EmergencyIcon fontSize="small" />, text: 'Quick Emergency', show: isCaregiver },
        { to: '/emergencies/active', icon: <EmergencyIcon fontSize="small" />, text: 'Active Emergencies', show: isAdmin || isDoctor },
        { to: '/emergencies/history', icon: <HistoryIcon fontSize="small" />, text: 'Emergency History', show: isAdmin || isDoctor },
        { to: '/emergencies/dispatch', icon: <LocationIcon fontSize="small" />, text: 'Dispatch Center', show: isAdmin },
        { to: '/emergencies/manage', icon: <SettingsIcon fontSize="small" />, text: 'Manage Emergencies', show: isAdmin },
      ],
    },
    {
      id: 'ambulances',
      show: isAdmin,
      icon: <AmbulanceIcon />,
      title: 'Ambulances',
      items: [
        { to: '/ambulances/track', icon: <LocationIcon fontSize="small" />, text: 'Track Ambulances', show: true },
        { to: '/ambulances/manage', icon: <AssignmentIcon fontSize="small" />, text: 'Manage Ambulances', show: true },
        { to: '/ambulances/drivers', icon: <PersonIcon fontSize="small" />, text: 'Ambulance Drivers', show: isAdmin },
        { to: '/ambulances/assignments', icon: <AssignmentIcon fontSize="small" />, text: 'Assignments', show: isAdmin },
      ],
    },
    {
      id: 'analytics',
      show: isAdmin || isDoctor,
      icon: <AnalyticsIcon />,
      title: 'Analytics',
      items: [
        { to: '/analytics/emergency-stats', icon: <EmergencyIcon fontSize="small" />, text: 'Emergency Statistics', show: true },
        { to: '/analytics/patient-stats', icon: <PeopleIcon fontSize="small" />, text: 'Patient Statistics', show: true },
        { to: '/analytics/hospital-performance', icon: <HospitalIcon fontSize="small" />, text: 'Hospital Performance', show: isAdmin },
        { to: '/analytics/system-analytics', icon: <TimelineIcon fontSize="small" />, text: 'System Analytics', show: isAdmin },
      ],
    },
    // {
    //   id: 'notifications',
    //   show: isAdmin || isDoctor || isCaregiver,
    //   icon: <NotificationsIcon />,
    //   title: 'Notifications',
    //   items: [
    //     { to: '/notifications/alerts', icon: <EmergencyIcon fontSize="small" />, text: 'Alerts', show: true },
    //     { to: '/notifications/messages', icon: <ContactIcon fontSize="small" />, text: 'Messages', show: true },
    //     { to: '/notifications/system', icon: <SettingsIcon fontSize="small" />, text: 'System Notifications', show: isAdmin },
    //   ],
    // },
    {
      id: 'settings',
      show: isAdmin,
      icon: <SettingsIcon />,
      title: 'Settings',
      items: [
        { to: '/settings/users', icon: <PeopleIcon fontSize="small" />, text: 'User Management', show: isAdmin },
        { to: '/settings/roles', icon: <AdminIcon fontSize="small" />, text: 'Role Management', show: isAdmin },
        { to: '/settings/hospitals', icon: <HospitalIcon fontSize="small" />, text: 'Hospital Settings', show: isAdmin },
        { to: '/settings/system', icon: <SettingsIcon fontSize="small" />, text: 'System Settings', show: true },
        { to: '/settings/profile', icon: <PersonIcon fontSize="small" />, text: 'My Profile', show: true },
      ],
    },
  ];

  return (
    <StyledDrawer variant="permanent">
      {/* Header */}
      <Box sx={{ 
        p: 2, 
        borderBottom: '1px solid #1E3A5F',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <StyledNavLink to="/dashboard">
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <EmergencyIcon sx={{ color: '#FF3B30', fontSize: 28 }} />
            <Typography
              variant="h6"
              sx={{
                color: '#FFFFFF',
                fontWeight: '700',
                fontSize: '1.1rem',
                background: 'linear-gradient(45deg, #00E5FF, #00B8D4)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Emergency
            </Typography>
          </Box>
        </StyledNavLink>
      </Box>

      {/* Main Navigation */}
      <List component="nav" sx={{ p: 1 }}>
        {sections.map((section) => (
          section.show && (
            <React.Fragment key={section.id}>
              <Box sx={{ cursor: 'pointer' }} onClick={() => toggleSection(section.id)}>
                <ListItem button sx={{ py: 1, px: 2 }}>
                  <StyledListItemIcon>
                    {section.icon}
                  </StyledListItemIcon>
                  <ListItemText 
                    primary={section.title} 
                    primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 500 }}
                  />
                  {openSections[section.id] ? 
                    <ExpandLess sx={{ color: '#94A3D3', fontSize: 20 }} /> : 
                    <ExpandMore sx={{ color: '#94A3D3', fontSize: 20 }} />
                  }
                </ListItem>
              </Box>
              <Collapse in={openSections[section.id]} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                  {section.items.map((item) => (
                    item.show && (
                      <StyledNavLink key={item.to} to={item.to}>
                        <ListItem button sx={{ pl: 4, py: 0.75 }}>
                          <ListItemIcon sx={{ minWidth: 36 }}>
                            {item.icon}
                          </ListItemIcon>
                          <ListItemText 
                            primary={item.text} 
                            primaryTypographyProps={{ fontSize: '0.85rem' }}
                          />
                        </ListItem>
                      </StyledNavLink>
                    )
                  ))}
                </List>
              </Collapse>
            </React.Fragment>
          )
        ))}

        {/* Admin Panel (Admin only) */}
        {isAdmin && (
          <StyledNavLink to="/admin-panel">
            <ListItem button sx={{ py: 1, px: 2, mt: 1 }}>
              <StyledListItemIcon>
                <AdminIcon sx={{ color: '#FFD700' }} />
              </StyledListItemIcon>
              <ListItemText 
                primary="Admin Panel" 
                primaryTypographyProps={{ 
                  fontSize: '0.9rem', 
                  fontWeight: 'bold',
                  color: '#FFD700'
                }}
              />
            </ListItem>
          </StyledNavLink>
        )}
      </List>

      {/* Footer - Quick Emergency Button for Caregivers */}
      {isCaregiver && (
        <Box sx={{ p: 2, mt: 'auto', borderTop: '1px solid #1E3A5F' }}>
          <StyledNavLink to="/emergency/quick-request">
            <ListItem 
              button 
              sx={{ 
                backgroundColor: '#FF3B30',
                color: 'white',
                borderRadius: 2,
                py: 1.5,
                '&:hover': {
                  backgroundColor: '#FF6B6B',
                },
              }}
            >
              <EmergencyIcon sx={{ mr: 1 }} />
              <ListItemText 
                primary="QUICK EMERGENCY" 
                primaryTypographyProps={{ 
                  fontSize: '0.85rem',
                  fontWeight: 'bold',
                }}
              />
            </ListItem>
          </StyledNavLink>
        </Box>
      )}
    </StyledDrawer>
  );
};

export default Sidebar;