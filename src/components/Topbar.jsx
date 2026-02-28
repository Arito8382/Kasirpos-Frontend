import { useState, useRef, useEffect } from 'react';
import { Bell, User, Settings, LogOut, Search, Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function Topbar({ setSidebarOpen }) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const navigate = useNavigate();
  
  const profileRef = useRef(null);
  const notifRef = useRef(null);

  const userStr = localStorage.getItem('ambajoss_user');
  const user = userStr ? JSON.parse(userStr) : { name: 'Admin', role: 'admin', avatar: null };

  const avatarUrl = user.avatar ? `http://localhost:8080/${user.avatar}` : null;

  const notifications = [
    { id: 1, text: "Stok Kopi Hitam sisa 5 pcs!", time: "Baru saja", type: "warning" },
    { id: 2, text: "Transaksi #TRX-102 berhasil.", time: "10 mnt lalu", type: "success" },
    { id: 3, text: "Admin menambahkan menu baru.", time: "1 jam lalu", type: "info" }
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) setIsProfileOpen(false);
      if (notifRef.current && !notifRef.current.contains(event.target)) setIsNotifOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    if (window.confirm("Yakin ingin keluar?")) {
      localStorage.removeItem('ambajoss_user');
      navigate('/login');
    }
  };

  return (
    <header className="bg-white/80 backdrop-blur-lg border-b border-slate-200 h-20 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button onClick={() => setSidebarOpen(true)} className="p-2 lg:hidden text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"><Menu size={24} /></button>
        <div className="hidden md:flex relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
          <input type="text" placeholder="Cari sesuatu..." className="bg-slate-50 border border-slate-200 text-slate-700 text-sm font-medium rounded-full focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 block w-64 pl-10 p-2.5 outline-none transition-all" />
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-5">
        
        <div className="relative" ref={notifRef}>
          <button onClick={() => setIsNotifOpen(!isNotifOpen)} className="p-2.5 text-slate-500 hover:bg-slate-100 rounded-full transition-colors relative">
            <Bell size={22} />
            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full animate-pulse"></span>
          </button>

          <AnimatePresence>
            {isNotifOpen && (
              <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }} className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50">
                <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50"><h3 className="font-bold text-slate-800">Notifikasi</h3><span className="text-xs font-bold bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full">3 Baru</span></div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map(n => (
                    <div key={n.id} className="p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer flex gap-3 items-start">
                      <div className={`w-2 h-2 mt-1.5 rounded-full shrink-0 ${n.type === 'warning' ? 'bg-red-500' : n.type === 'success' ? 'bg-emerald-500' : 'bg-blue-500'}`}></div>
                      <div><p className="text-sm font-medium text-slate-700 leading-tight">{n.text}</p><p className="text-xs text-slate-400 mt-1">{n.time}</p></div>
                    </div>
                  ))}
                </div>
                <div className="p-3 text-center border-t border-slate-100"><button className="text-xs font-bold text-indigo-600 hover:text-indigo-800">Lihat Semua Notifikasi</button></div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="w-px h-8 bg-slate-200 hidden md:block"></div>

        <div className="relative" ref={profileRef}>
          <button onClick={() => setIsProfileOpen(!isProfileOpen)} className="flex items-center gap-3 p-1 pr-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-full transition-colors">
            <div className="w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold shadow-inner overflow-hidden border border-slate-200">
              {avatarUrl ? <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" /> : user.name.charAt(0).toUpperCase()}
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-bold text-slate-800 leading-tight">{user.name}</p>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{user.role}</p>
            </div>
          </button>

          <AnimatePresence>
            {isProfileOpen && (
              <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }} className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50">
                <div className="p-5 border-b border-slate-100 bg-slate-50 text-center">
                  <div className="w-14 h-14 mx-auto rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-display font-black text-2xl mb-2 border-2 border-white shadow-sm overflow-hidden">
                    {avatarUrl ? <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" /> : user.name.charAt(0).toUpperCase()}
                  </div>
                  <p className="font-bold text-slate-800">{user.name}</p>
                  <p className="text-xs font-medium text-slate-500">@{user.username}</p>
                </div>
                
                <div className="p-2">
                  <button onClick={() => { navigate('/profile'); setIsProfileOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors">
                    <User size={18} /> Profil Saya
                  </button>
                  <button onClick={() => { navigate('/settings'); setIsProfileOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors">
                    <Settings size={18} /> Pengaturan Sistem
                  </button>
                </div>
                
                <div className="p-2 border-t border-slate-100">
                  <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-red-600 hover:bg-red-50 rounded-xl transition-colors">
                    <LogOut size={18} /> Keluar (Log Out)
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </header>
  );
}
