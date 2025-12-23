// import React, { createContext, useState, useEffect, useContext } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { auth, db } from '../firebase/config'; // Import Firebase auth and db
// import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
// import { doc, getDoc } from 'firebase/firestore';

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [isAuthenticated, setIsAuthenticated] = useState(() => {
//     const storedAuth = localStorage.getItem('isAuthenticated');
//     return storedAuth ? JSON.parse(storedAuth) : false;
//   });

//   const [userRole, setUserRole] = useState(() => {
//     return localStorage.getItem('userRole') || '';
//   });

//   const [userStatus, setUserStatus] = useState(() => {
//     return localStorage.getItem('userStatus') || '';
//   });

//   const [user, setUser] = useState(() => {
//     const storedUser = localStorage.getItem('user');
//     return storedUser ? JSON.parse(storedUser) : null;
//   });

//   const [loading, setLoading] = useState(false); // Add this line

//   const navigate = useNavigate();

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
//       if (firebaseUser) {
//         // User is signed in, fetch user data from Firestore
//         const userDocRef = doc(db, "users", firebaseUser.uid);
//         const userDocSnap = await getDoc(userDocRef);

//         let role = 'UNKNOWN';
//         let status = 'ACTIVE';
//         if (userDocSnap.exists()) {
//           const firestoreUserData = userDocSnap.data();
//           role = firestoreUserData.role ? firestoreUserData.role.toUpperCase() : 'UNKNOWN';
//           status = firestoreUserData.status || 'ACTIVE';
//         } else {
//           console.warn("User document not found in Firestore for UID:", firebaseUser.uid);
//         }

//         const userData = {
//           uid: firebaseUser.uid,
//           email: firebaseUser.email,
//           role: role,
//           status: status,
//           // Add other relevant user data from Firestore if needed
//         };

//         setIsAuthenticated(true);
//         setUserRole(role);
//         setUserStatus(status);
//         setUser(userData);
//         localStorage.setItem('isAuthenticated', 'true');
//         localStorage.setItem('userRole', role);
//         localStorage.setItem('userStatus', status);
//         localStorage.setItem('user', JSON.stringify(userData));
//       } else {
//         // User is signed out
//         setIsAuthenticated(false);
//         setUserRole('');
//         setUserStatus('');
//         setUser(null);
//         localStorage.removeItem('isAuthenticated');
//         localStorage.removeItem('userRole');
//         localStorage.removeItem('userStatus');
//         localStorage.removeItem('user');
//         localStorage.removeItem('rememberedUsername');
//       }
//     });

//     return () => unsubscribe();
//   }, []);

//   // Firebase login with email and password
//   const loginWithEmail = async (email, password) => {
//     setLoading(true);
//     try {
//       const userCredential = await signInWithEmailAndPassword(auth, email, password);
//       const firebaseUser = userCredential.user;

//       // Fetch user data from Firestore
//       const userDocRef = doc(db, "users", firebaseUser.uid);
//       const userDocSnap = await getDoc(userDocRef);

//       let role = 'UNKNOWN';
//       let status = 'ACTIVE';
//       if (userDocSnap.exists()) {
//         const firestoreUserData = userDocSnap.data();
//         role = firestoreUserData.role ? firestoreUserData.role.toUpperCase() : 'UNKNOWN';
//         status = firestoreUserData.status || 'ACTIVE';
//       } else {
//         console.warn("User document not found in Firestore for UID:", firebaseUser.uid);
//         // Optionally, throw an error or handle this case where user exists in Auth but not Firestore
//       }

//       const userData = {
//         uid: firebaseUser.uid,
//         email: firebaseUser.email,
//         role: role,
//         status: status,
//         // Add other relevant user data from Firestore if needed
//       };

//       setIsAuthenticated(true);
//       setUserRole(role);
//       setUserStatus(status);
//       setUser(userData);
//       localStorage.setItem('isAuthenticated', 'true');
//       localStorage.setItem('userRole', role);
//       localStorage.setItem('userStatus', status);
//       localStorage.setItem('user', JSON.stringify(userData));

//       if (status !== 'ACTIVE') {
//         alert('Your account is not active. Please contact admin.');
//         await signOut(auth); // Sign out if not active
//         return navigate('/not-authorized');
//       }

//       // Role-based redirection
//       if (role === 'ADMIN') {
//         navigate('/dashboard');
//       } else if (role === 'CAREGIVER') {
//         navigate('/caregiver-dashboard');
//       } else if (role === 'DOCTOR') {
//         navigate('/doctor-dashboard');
//       } else {
//         navigate('/dashboard'); // fallback
//       }
//       return userData;
//     } catch (error) {
//       console.error('Firebase login error:', error);
//       throw error; // Rethrow to be handled by the caller (e.g., login.jsx)
//     } finally {
//       setLoading(false);
//     }
//   };

//   const logout = async () => {
//     try {
//       await signOut(auth);
//       // State will be updated by onAuthStateChanged listener
//       navigate('/');
//     } catch (error) {
//       console.error('Firebase logout error:', error);
//     }
//   };

//   const value = { 
//     isAuthenticated, 
//     logout, 
//     userRole, 
//     userStatus,
//     user,
//     loginWithEmail 
//   };

//   return (
//     <AuthContext.Provider value={value}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// };

import React, { createContext, useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, realtimeDb } from '../firebase/config';
import { signOut, onAuthStateChanged } from 'firebase/auth';
import { ref, get } from 'firebase/database';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const storedAuth = localStorage.getItem('isAuthenticated');
    return storedAuth ? JSON.parse(storedAuth) : false;
  });

  const [userRole, setUserRole] = useState(() => {
    return localStorage.getItem('userRole') || '';
  });

  const [userStatus, setUserStatus] = useState(() => {
    return localStorage.getItem('userStatus') || '';
  });

  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Check Realtime Database for user by username
  const checkRealtimeDatabaseUser = async (username, password) => {
    try {
      const userRef = ref(realtimeDb, `users/${username}`);
      const snapshot = await get(userRef);
      
      if (snapshot.exists()) {
        const userData = snapshot.val();
        
        // Verify password (plain text comparison - same as Flutter)
        if (userData.password === password) {
          return {
            username: username,
            email: userData.email || '',
            phone: userData.phone || '',
            role: (userData.role || 'USER').toUpperCase(),
            status: 'ACTIVE'
          };
        } else {
          throw new Error('Invalid password');
        }
      } else {
        throw new Error('User not found');
      }
    } catch (error) {
      console.error('Realtime Database error:', error);
      throw error;
    }
  };

  // Main login function
  const loginWithUsername = async (username, password) => {
    setLoading(true);
    try {
      // Check Realtime Database (where Flutter stores data)
      const realtimeUser = await checkRealtimeDatabaseUser(username, password);
      
      // If found in Realtime Database, create session
      const userData = {
        uid: username,
        username: username,
        email: realtimeUser.email,
        role: realtimeUser.role,
        status: realtimeUser.status,
        phone: realtimeUser.phone
      };

      // Save to state and localStorage
      setIsAuthenticated(true);
      setUserRole(realtimeUser.role);
      setUserStatus(realtimeUser.status);
      setUser(userData);
      
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userRole', realtimeUser.role);
      localStorage.setItem('userStatus', realtimeUser.status);
      localStorage.setItem('user', JSON.stringify(userData));

      // Role-based redirection
      let redirectPath = '/dashboard';
      switch (realtimeUser.role) {
        case 'CAREGIVER':
          redirectPath = '/caregiver-dashboard';
          break;
        case 'DOCTOR':
          redirectPath = '/doctor-dashboard';
          break;
        case 'HOSPITAL':
          redirectPath = '/hospital-dashboard';
          break;
        case 'ADMIN':
          redirectPath = '/admin-dashboard';
          break;
        default:
          redirectPath = '/dashboard';
      }
      
      navigate(redirectPath);
      
      return userData;
      
    } catch (error) {
      console.error('Login error:', error);
      throw new Error(error.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  // Handle Firebase Auth state changes (optional)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        console.log('Firebase Auth user detected');
      }
    });

    return () => unsubscribe();
  }, []);

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.log('Firebase Auth logout not needed');
    }
    
    // Clear all local state and storage
    setIsAuthenticated(false);
    setUserRole('');
    setUserStatus('');
    setUser(null);
    
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userStatus');
    localStorage.removeItem('user');
    localStorage.removeItem('rememberedUsername');
    
    navigate('/login');
  };

  const value = { 
    isAuthenticated, 
    logout, 
    userRole, 
    userStatus,
    user,
    loading,
    loginWithUsername
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};