import React from 'react';
import { Navigate } from 'react-router-dom';
import Card from '../pages/err';
import SignIn from '../pages/Signin';
import Start from '../pages/Start';

function ProtectedRoute({ children, role }) {
  const userData = localStorage.getItem('user');
  let userRole = null;

  if (userData) {
    try {
      const user = JSON.parse(userData);
      userRole = user.role;
    } catch (e) {
      return <Start />;
    }
  }

  if (!userRole || (role && userRole !== role)) {
    return <Card />;
    // return <Navigate to="/signin" />;
  }

  return children;
}

export default ProtectedRoute;
