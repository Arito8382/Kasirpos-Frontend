import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from '../components/Topbar'; // Pastikan foldernya 'components' (c kecil)

export default function MainLayout() {
  // Logika deteksi layar HP/PC bawaan bos Riko
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth > 768);

  useEffect(() => {
    const handleResize = () => setIsSidebarOpen(window.innerWidth > 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      {/* Panggil Komponen Sidebar */}
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      
      {/* Area Konten Kanan */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        
        {/* Panggil Komponen Topbar Pintar yang baru kita buat */}
        <Topbar setSidebarOpen={setIsSidebarOpen} />
        
        {/* Render Konten Halaman (Dashboard, Kasir, dll) */}
        <main className="flex-1 p-4 lg:p-8 overflow-auto">
          <Outlet />
        </main>
        
      </div>
    </div>
  );
}
