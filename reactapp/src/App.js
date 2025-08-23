import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div>
          <h1>Product Management System</h1>
          <AppRoutes />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;