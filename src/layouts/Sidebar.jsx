import { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, ShoppingCart, Package, Users, X, Archive, 
  ChevronDown, ChevronRight, Store, LogOut, Wallet, FileText, 
  Boxes, ClipboardList, Database, UserCog, Ticket, Settings, Printer, AlertCircle
} from 'lucide-react';

export default function Sidebar({ isOpen, setIsOpen }) {
  const [openSubmenu, setOpenSubmenu] = useState('');
  const [showLogoutModal, setShowLogoutModal] = useState(false); // State khusus modal logout
  const location = useLocation();
  const navigate = useNavigate();
  
  // Ambil data user dari localStorage
  const userStr = localStorage.getItem('ambajoss_user');
  const user = userStr ? JSON.parse(userStr) : { role: 'kasir' };

  // Definisi 25 Menu Pintar
  const getMenuItems = () => {
    const menus = [
      // ================= KATEGORI 1: OPERASIONAL =================
      { divider: true, title: 'MENU UTAMA', allowed: ['admin', 'kasir'] },
      { name: 'Dashboard', icon: LayoutDashboard, path: '/', allowed: ['admin'] },
      { name: 'Kasir & Transaksi', icon: ShoppingCart, path: '/transactions', allowed: ['admin', 'kasir'] },
      
      {
        name: 'Katalog', icon: Package, allowed: ['admin', 'kasir'],
        submenus: [
          { name: 'Data Produk', path: '/products' },
          { name: 'Kategori Produk', path: '/categories' },
        ],
      },
      { name: 'Pelanggan (CRM)', icon: Users, path: '/customers', allowed: ['admin', 'kasir'] },

      {
        name: 'Keuangan & Kas', icon: Wallet, allowed: ['admin', 'kasir'],
        submenus: [
          { name: 'Kas Harian Kasir', path: '/daily-cash', allowed: ['admin', 'kasir'] },
          { name: 'Mutasi Kas', path: '/cash-mutations', allowed: ['admin'] },
          { name: 'Kas Bulanan', path: '/monthly-cash', allowed: ['admin'] },
        ],
      },
      
      {
        name: 'Manajemen Stok', icon: Boxes, allowed: ['admin'],
        submenus: [
          { name: 'Stok Outlet', path: '/outlet-stocks' },
          { name: 'Mutasi Stok', path: '/stock-mutations' },
        ],
      },

      {
        name: 'Laporan & Riwayat', icon: FileText, allowed: ['admin'],
        submenus: [
          { name: 'Laporan Penjualan', path: '/reports' },
          { name: 'Riwayat Cetak', path: '/print-history' },
        ],
      },
      
      { name: 'Cabang Outlet', icon: Store, path: '/outlets', allowed: ['admin'] },

      // ================= KATEGORI 2: ADMINISTRATOR =================
      { divider: true, title: 'ADMINISTRATOR', allowed: ['admin'] },
      { name: 'Log Aktivitas', icon: ClipboardList, path: '/activity-logs', allowed: ['admin'] },
      
      {
        name: 'Pusat Arsip', icon: Archive, allowed: ['admin'],
        submenus: [
          { name: 'Dashboard Arsip', path: '/archive-dashboard' },
          { name: 'Arsip Transaksi', path: '/archive-transactions' },
          { name: 'Log Arsip', path: '/archive-logs' },
        ],
      },
      { name: 'Backup Database', icon: Database, path: '/backup', allowed: ['admin'] },

      // ================= KATEGORI 3: PENGATURAN =================
      { divider: true, title: 'PENGATURAN', allowed: ['admin'] },
      { name: 'Manajemen User', icon: UserCog, path: '/users', allowed: ['admin'] },
      
      {
        name: 'Promo & Diskon', icon: Ticket, allowed: ['admin'],
        submenus: [
          { name: 'Voucher Promo', path: '/vouchers' },
          { name: 'Diskon Otomatis', path: '/discounts' },
        ],
      },

      {
        name: 'Sistem & Hardware', icon: Settings, allowed: ['admin'],
        submenus: [
          { name: 'Sistem & Payment', path: '/payment-system' },
          { name: 'Sistem & Outlet Pusat', path: '/central-outlet' },
          { name: 'Branding Web', path: '/branding' },
        ],
      },
      { name: 'Printer Struk', icon: Printer, path: '/printer-settings', allowed: ['admin'] },
    ];

    return menus.filter(m => {
      if (!m.allowed.includes(user.role)) return false;
      if (m.submenus) {
        m.submenus = m.submenus.filter(sub => !sub.allowed || sub.allowed.includes(user.role));
        if (m.submenus.length === 0) return false;
      }
      return true;
    });
  };

  const menuItems = getMenuItems();

  // Eksekusi fungsi logout
  const executeLogout = () => {
    localStorage.removeItem('ambajoss_user');
    navigate('/login');
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsOpen(false)} className="fixed inset-0 bg-slate-900/50 z-40 md:hidden backdrop-blur-sm" />
        )}
      </AnimatePresence>

      <motion.aside
        initial={{ x: "-100%" }} 
        animate={{ x: isOpen ? 0 : "-100%" }} 
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed top-0 left-0 h-screen w-72 bg-white border-r border-slate-200 z-50 md:relative md:translate-x-0 flex flex-col shadow-sm"
      >
        <div className="flex items-center justify-between h-16 px-6 border-b border-slate-200 bg-white shrink-0">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 text-white p-1.5 rounded-lg shadow-sm"><Store size={22} /></div>
            <span className="text-2xl font-display font-black text-slate-800 tracking-wide">AMBA<span className="text-indigo-600">JOSS</span></span>
          </div>
          <button onClick={() => setIsOpen(false)} className="md:hidden text-slate-400"><X size={24} /></button>
        </div>

        {/* Area Menu Scrollable */}
        <nav className="flex-1 px-4 py-5 space-y-1 overflow-y-auto scroll-smooth custom-scrollbar">
          {menuItems.map((item, index) => {
            if (item.divider) return <div key={`div-${index}`} className="pt-5 pb-2 px-3 mt-2 border-t border-slate-100 first:border-0 first:mt-0 first:pt-0"><p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">{item.title}</p></div>;

            if (item.submenus) {
              const isSubmenuActive = item.submenus.some(sub => location.pathname === sub.path);
              const isExpanded = openSubmenu === item.name || isSubmenuActive;
              
              return (
                <div key={item.name} className="flex flex-col mb-1">
                  <button onClick={() => setOpenSubmenu(openSubmenu === item.name ? '' : item.name)} className={`flex items-center justify-between w-full px-3 py-2.5 rounded-xl transition-colors ${isSubmenuActive ? 'text-indigo-700 bg-indigo-50 font-bold' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-semibold'}`}>
                    <div className="flex items-center gap-3"><item.icon size={20} className={isSubmenuActive ? 'text-indigo-600' : 'text-slate-400'} strokeWidth={isSubmenuActive ? 2.5 : 2} /><span>{item.name}</span></div>
                    {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                  </button>
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                        <div className="ml-9 mt-1 mb-2 space-y-1 border-l-2 border-indigo-100 pl-2">
                          {item.submenus.map((sub) => (
                            <NavLink key={sub.name} to={sub.path} className={({ isActive }) => `block px-3 py-2 rounded-lg text-sm transition-colors font-medium ${isActive ? 'text-indigo-700 bg-indigo-50/50 font-bold' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'}`}>{sub.name}</NavLink>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <NavLink key={item.name} to={item.path} className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all font-semibold mb-1 ${isActive ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}>
                {({ isActive }) => (<><item.icon size={20} className={isActive ? 'text-white' : 'text-slate-400'} strokeWidth={isActive ? 2.5 : 2} /><span>{item.name}</span></>)}
              </NavLink>
            );
          })}
        </nav>

        {/* Tombol Logout (Sekarang memanggil Modal) */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 shrink-0">
          <button onClick={() => setShowLogoutModal(true)} className="flex items-center justify-center gap-3 w-full px-4 py-3 rounded-xl text-red-600 bg-red-50 hover:bg-red-600 hover:text-white transition-all font-bold group shadow-sm">
            <LogOut size={20} className="group-hover:scale-110 transition-transform" strokeWidth={2.5} />
            <span>Keluar Sistem</span>
          </button>
        </div>
      </motion.aside>

      {/* MODAL KONFIRMASI LOGOUT MEWAH */}
      <AnimatePresence>
        {showLogoutModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 max-w-sm w-full text-center border border-slate-100"
            >
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-5 shadow-inner border border-red-200">
                <LogOut size={36} className="text-red-500 ml-1" strokeWidth={2.5} />
              </div>
              <h3 className="text-xl font-display font-bold text-slate-800 mb-2">Keluar dari AmbaJoss?</h3>
              <p className="text-slate-500 font-medium text-sm mb-6">
                Sesi Anda akan diakhiri. Anda harus login kembali untuk masuk ke sistem.
              </p>
              
              <div className="flex gap-3">
                <button 
                  onClick={() => setShowLogoutModal(false)} 
                  className="flex-1 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-all active:scale-95 text-sm"
                >
                  Batal
                </button>
                <button 
                  onClick={executeLogout} 
                  className="flex-1 py-3.5 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl transition-all shadow-md shadow-red-500/30 active:scale-95 text-sm"
                >
                  Ya, Keluar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
        .custom-scrollbar:hover::-webkit-scrollbar-thumb { background: #cbd5e1; }
      `}</style>
    </>
  );
}

