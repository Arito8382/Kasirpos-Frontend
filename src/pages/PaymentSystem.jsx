import { useEffect, useState } from 'react';
import { Settings, Store, CreditCard, Receipt, Save, Loader2, CheckCircle2, Building2, MapPin, Phone, Percent, WalletCards, AlignLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PaymentSystem() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [activeTab, setActiveTab] = useState('profil');

  // State Pengaturan Default
  const [formData, setFormData] = useState({
    shop_name: '',
    shop_address: '',
    shop_phone: '',
    tax_percentage: '0',
    receipt_footer: '',
    payment_methods: ''
  });

  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => {
        if (data.status === 200 && data.data) {
          setFormData(prevState => ({
            ...prevState,
            ...data.data
          }));
        }
        setIsLoading(false);
      })
      .catch(err => {
        console.error("Gagal menarik pengaturan", err);
        setIsLoading(false);
      });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      // Tambahkan user_id 1 (Admin) untuk direkam di CCTV
      const payload = { ...formData, user_id: 1 }; 
      
      const response = await fetch('/api/settings/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      const result = await response.json();
      if (response.ok) {
        setSuccessMsg(result.message);
        setTimeout(() => setSuccessMsg(''), 3000);
      } else {
        alert(result.message || 'Gagal menyimpan pengaturan');
      }
    } catch (error) {
      console.error(error);
      alert('Terjadi kesalahan jaringan.');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <Loader2 size={48} className="text-slate-400 animate-spin mb-4" />
        <p className="text-slate-500 font-bold tracking-wide animate-pulse">Menyiapkan Dapur Sistem...</p>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="max-w-5xl mx-auto space-y-6 md:space-y-8 relative z-0 pb-10">
      
      {/* Header Halaman */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 bg-slate-900 p-6 md:p-8 rounded-3xl border border-slate-800 shadow-xl relative overflow-hidden text-white">
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="z-10 relative">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 bg-slate-800 text-indigo-400 rounded-xl shadow-inner border border-slate-700"><Settings size={24} strokeWidth={2.5} /></div>
            <h1 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight text-white">Sistem & Payment</h1>
          </div>
          <p className="text-slate-400 font-medium ml-1">Konfigurasi profil toko, pajak, dan metode pembayaran digital.</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col md:flex-row min-h-[500px]">
        
        {/* Sidebar Tabs */}
        <div className="w-full md:w-72 bg-slate-50 border-r border-slate-200 p-6 flex flex-col gap-2">
          <button type="button" onClick={() => setActiveTab('profil')} className={`flex items-center gap-3 w-full p-4 rounded-2xl font-bold transition-all text-left ${activeTab === 'profil' ? 'bg-white border border-slate-200 text-indigo-600 shadow-sm' : 'text-slate-500 hover:bg-slate-200/50 hover:text-slate-700'}`}>
            <Store size={20} className={activeTab === 'profil' ? 'text-indigo-600' : 'text-slate-400'} /> Identitas Toko
          </button>
          <button type="button" onClick={() => setActiveTab('payment')} className={`flex items-center gap-3 w-full p-4 rounded-2xl font-bold transition-all text-left ${activeTab === 'payment' ? 'bg-white border border-slate-200 text-indigo-600 shadow-sm' : 'text-slate-500 hover:bg-slate-200/50 hover:text-slate-700'}`}>
            <CreditCard size={20} className={activeTab === 'payment' ? 'text-indigo-600' : 'text-slate-400'} /> Payment Methods
          </button>
          <button type="button" onClick={() => setActiveTab('struk')} className={`flex items-center gap-3 w-full p-4 rounded-2xl font-bold transition-all text-left ${activeTab === 'struk' ? 'bg-white border border-slate-200 text-indigo-600 shadow-sm' : 'text-slate-500 hover:bg-slate-200/50 hover:text-slate-700'}`}>
            <Receipt size={20} className={activeTab === 'struk' ? 'text-indigo-600' : 'text-slate-400'} /> Pajak & Struk
          </button>
        </div>

        {/* Form Content Area */}
        <div className="flex-1 p-6 md:p-10 flex flex-col justify-between">
          <div className="max-w-xl">
            {/* TAB: PROFIL TOKO */}
            {activeTab === 'profil' && (
              <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <div>
                  <h2 className="text-2xl font-display font-bold text-slate-800 mb-1">Identitas Toko</h2>
                  <p className="text-sm font-medium text-slate-500 mb-6">Informasi dasar ini akan ditampilkan di header struk pembelian.</p>
                </div>
                
                <div>
                  <label className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest mb-2"><Building2 size={14}/> Nama Toko</label>
                  <input type="text" name="shop_name" value={formData.shop_name} onChange={handleChange} required className="w-full bg-slate-50 border border-slate-200 text-slate-800 font-bold rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none p-4 transition-all" placeholder="Contoh: AmbaJoss POS" />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest mb-2"><Phone size={14}/> Nomor Telepon / WA</label>
                  <input type="text" name="shop_phone" value={formData.shop_phone} onChange={handleChange} required className="w-full bg-slate-50 border border-slate-200 text-slate-800 font-bold rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none p-4 transition-all" placeholder="Contoh: 081234567890" />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest mb-2"><MapPin size={14}/> Alamat Lengkap</label>
                  <textarea name="shop_address" value={formData.shop_address} onChange={handleChange} required rows="3" className="w-full bg-slate-50 border border-slate-200 text-slate-800 font-medium rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none p-4 transition-all resize-none" placeholder="Contoh: Jl. Merdeka No. 1..." />
                </div>
              </motion.div>
            )}

            {/* TAB: PAYMENT METHODS */}
            {activeTab === 'payment' && (
              <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <div>
                  <h2 className="text-2xl font-display font-bold text-slate-800 mb-1">Metode Pembayaran</h2>
                  <p className="text-sm font-medium text-slate-500 mb-6">Tentukan cara bayar apa saja yang diterima oleh kasir (Pisahkan dengan koma).</p>
                </div>

                <div className="bg-indigo-50 border border-indigo-100 p-5 rounded-2xl mb-6">
                  <div className="flex items-start gap-3">
                    <WalletCards size={20} className="text-indigo-600 shrink-0 mt-0.5" />
                    <p className="text-sm font-medium text-indigo-800 leading-relaxed">
                      Ketikkan metode pembayaran yang aktif. Opsi ini akan muncul otomatis saat Kasir melakukan proses Checkout pesanan.
                    </p>
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Daftar Metode Pembayaran</label>
                  <textarea name="payment_methods" value={formData.payment_methods} onChange={handleChange} rows="4" className="w-full bg-slate-50 border border-slate-200 text-slate-800 font-bold rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none p-4 transition-all resize-none" placeholder="Cash, QRIS, BCA, Mandiri, GoPay, OVO" />
                  <p className="text-xs font-bold text-slate-400 mt-2">* Gunakan tanda koma (,) untuk memisahkan setiap opsi.</p>
                </div>
              </motion.div>
            )}

            {/* TAB: PAJAK & STRUK */}
            {activeTab === 'struk' && (
              <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <div>
                  <h2 className="text-2xl font-display font-bold text-slate-800 mb-1">Pajak & Catatan Struk</h2>
                  <p className="text-sm font-medium text-slate-500 mb-6">Atur PPN dan pesan penutup yang dicetak di ujung nota.</p>
                </div>
                
                <div>
                  <label className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest mb-2"><Percent size={14}/> Pajak PPN (%)</label>
                  <input type="number" name="tax_percentage" value={formData.tax_percentage} onChange={handleChange} min="0" max="100" className="w-full sm:w-1/2 bg-slate-50 border border-slate-200 text-slate-800 font-bold rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none p-4 transition-all" placeholder="Contoh: 11" />
                  <p className="text-xs font-bold text-slate-400 mt-2">* Isi 0 jika tokomu tidak menerapkan pajak.</p>
                </div>

                <div className="pt-4">
                  <label className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest mb-2"><AlignLeft size={14}/> Catatan Bawah Struk (Footer)</label>
                  <textarea name="receipt_footer" value={formData.receipt_footer} onChange={handleChange} rows="4" className="w-full bg-slate-50 border border-slate-200 text-slate-800 font-medium rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none p-4 transition-all resize-none" placeholder="Contoh: Terima kasih atas kunjungan Anda..." />
                </div>
              </motion.div>
            )}
          </div>

          {/* Tombol Aksi Bawah */}
          <div className="mt-10 pt-6 border-t border-slate-100 flex items-center justify-between">
            <AnimatePresence>
              {successMsg && (
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-2 text-emerald-600 font-bold text-sm bg-emerald-50 px-4 py-2 rounded-lg border border-emerald-100">
                  <CheckCircle2 size={18} /> {successMsg}
                </motion.div>
              )}
            </AnimatePresence>
            
            <button type="submit" disabled={isSaving} className="ml-auto px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-indigo-500/30 active:scale-95 flex items-center justify-center gap-2">
              {isSaving ? <Loader2 size={20} className="animate-spin" /> : <Save size={20} strokeWidth={2.5} />}
              <span>Simpan Perubahan</span>
            </button>
          </div>

        </div>
      </form>

    </motion.div>
  );
}
