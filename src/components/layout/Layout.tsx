import React from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-surface">
      <Sidebar />
      <div className="lg:ml-64">
        <Topbar />
        <main className="pt-24 px-4 md:px-8 pb-12 max-w-7xl mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
