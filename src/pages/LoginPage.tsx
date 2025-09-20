import React from 'react';
import Navbar from '../components/Navbar';
import AuthPage from '../components/AuthPage';

const LoginPage: React.FC = () => {
  return (
    <>
      <Navbar />
      <AuthPage />
    </>
  );
};

export default LoginPage