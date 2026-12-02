import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../common/Navbar';
import { MobileBottomNav } from '../common/MobileBottomNav';
import { Footer } from '../common/Footer';
import { PwaInstallPrompt } from '../common/PwaInstallPrompt';

export const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-grow pb-mobile-nav">
        <Outlet />
      </main>
      <Footer />
      <MobileBottomNav />
      <PwaInstallPrompt />
    </div>
  );
};
