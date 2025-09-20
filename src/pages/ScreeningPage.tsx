import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import ScreeningForm from '../components/ScreeningForm';
import AuthPage from '../components/AuthPage';

const ScreeningPage: React.FC = () => {
  const [screeningComplete, setScreeningComplete] = useState(false);
  const [screeningData, setScreeningData] = useState<any>(null);

  const handleScreeningComplete = (data: any) => {
    setScreeningData(data);
    setScreeningComplete(true);
  };

  // Don't show navbar on auth page after screening completion
  if (screeningComplete) {
    return (
      <>
        <Navbar />
        <AuthPage screeningData={screeningData} />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <ScreeningForm onComplete={handleScreeningComplete} />
    </>
  );
};

export default ScreeningPage;