import React from 'react';
import './App.css';
import LandingPage from './components/LandingPage';
import { Analytics } from "@vercel/analytics/react";

function App() {
  return (
    <div className="App">
      <LandingPage />
      <Analytics />
    </div>
  );
}

export default App;