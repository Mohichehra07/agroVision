import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import Auth from './pages/Auth';
import Market from './pages/Market';
import ChatAI from './pages/ChatAI';
import Scanner from './pages/Scanner';
import ExpertQnA from './pages/ExpertQnA';
import PremiumConsultation from './pages/PremiumConsultation';
import Profile from './pages/Profile';
import Notifications from './pages/Notifications';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth" element={<Auth />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="market" element={<Market />} />
          <Route path="chat" element={<ChatAI />} />
          <Route path="scanner" element={<Scanner />} />
          <Route path="expert" element={<ExpertQnA />} />
          <Route path="premium" element={<PremiumConsultation />} />
          <Route path="profile" element={<Profile />} />
          <Route path="notifications" element={<Notifications />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
