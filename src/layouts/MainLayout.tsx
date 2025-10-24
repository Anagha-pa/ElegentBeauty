import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import AccessibilityWidget from "../components/AccessibilityWidget";

const MainLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <AccessibilityWidget />
      <WhatsAppButton />
      <Footer />
    </div>
  );
};

export default MainLayout;