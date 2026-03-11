import React, { useState, useEffect } from 'react';
import { User, UserRole, BusinessUnit, MemberStats, AdminStats, Transaction } from './types';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Users, 
  TrendingUp, 
  LogOut, 
  Store, 
  Coffee, 
  Truck,
  PlusCircle,
  History,
  PieChart,
  User as UserIcon,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Navbar = ({ user, onLogout }: { user: User | null, onLogout: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold">K</div>
              <span className="text-xl font-bold text-slate-900 tracking-tight">Koperasi<span className="text-emerald-600">Digital</span></span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            {user && (
              <>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <UserIcon size={16} />
                  <span>{user.name} ({user.role})</span>
                </div>
                <button 
                  onClick={onLogout}
                  className="flex items-center gap-2 text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
                >
                  <LogOut size={16} />
                  Keluar
                </button>
              </>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {user && (
                <>
                  <div className="py-2 text-sm text-slate-600 border-b border-slate-50 mb-2">
                    {user.name} ({user.role})
                  </div>
                  <button 
                    onClick={onLogout}
                    className="w-full flex items-center gap-2 py-2 text-sm font-medium text-red-600"
                  >
                    <LogOut size={16} />
                    Keluar
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// --- Pages ---

const LandingPage = ({ onLoginClick }: { onLoginClick: () => void }) => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden bg-slate-900 text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#10b981,transparent_50%)]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6"
            >
              Membangun Ekonomi <span className="text-emerald-400">Bersama</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-slate-300 mb-10"
            >
              Sistem Koperasi Digital Terpadu untuk transparansi, kemudahan transaksi, dan pembagian SHU yang adil bagi seluruh anggota.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row justify-center gap-4"
            >
              <button 
                onClick={onLoginClick}
                className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-lg transition-all shadow-lg shadow-emerald-900/20"
              >
                Masuk ke Sistem
              </button>
              <button className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold text-lg transition-all backdrop-blur-sm">
                Pelajari Lebih Lanjut
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Business Units */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">3 Unit Usaha Utama Kami</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Kami mengelola tiga sektor bisnis strategis untuk memenuhi kebutuhan anggota dan masyarakat.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Wilco', icon: <Truck className="text-blue-600" />, desc: 'Distribusi pupuk dan alat pertanian berkualitas untuk mendukung ketahanan pangan.', color: 'bg-blue-50' },
              { name: 'Waserda', icon: <ShoppingBag className="text-emerald-600" />, desc: 'Warung Serba Ada yang menyediakan kebutuhan pokok sehari-hari dengan harga kompetitif.', color: 'bg-emerald-50' },
              { name: 'Kopikilo', icon: <Coffee className="text-orange-600" />, desc: 'Unit pengolahan dan pemasaran kopi lokal unggulan untuk kesejahteraan petani.', color: 'bg-orange-50' },
            ].map((unit, i) => (
              <motion.div 
                key={unit.name}
                whileHover={{ y: -5 }}
                className="p-8 rounded-3xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all"
              >
                <div className={`w-14 h-14 ${unit.color} rounded-2xl flex items-center justify-center mb-6`}>
                  {React.cloneElement(unit.icon as React.ReactElement, { size: 28 })}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{unit.name}</h3>
                <p className="text-slate-600 leading-relaxed">{unit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const LoginPage = ({ onLogin }: { onLogin: (user: User) => void }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (data.success) {
        onLogin(data.user);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Terjadi kesalahan koneksi');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl shadow-slate-200 border border-slate-100 p-8 md:p-10"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">K</div>
          <h2 className="text-3xl font-bold text-slate-900">Selamat Datang</h2>
          <p className="text-slate-500 mt-2">Masuk ke akun Koperasi Anda</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Username</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
              placeholder="Masukkan username"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
              placeholder="••••••••"
              required
            />
          </div>

          {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-lg transition-all shadow-lg shadow-emerald-900/10 disabled:opacity-50"
          >
            {loading ? 'Memproses...' : 'Masuk Sekarang'}
          </button>
        </form>
        
        <div className="mt-8 pt-8 border-t border-slate-100 text-center">
          <p className="text-sm text-slate-500">Lupa password? Hubungi Admin Koperasi</p>
        </div>
      </motion.div>
    </div>
  );
};

const MemberDashboard = ({ user }: { user: User }) => {
  const [stats, setStats] = useState<MemberStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/member/${user.id}/stats`)
      .then(res => res.json())
      .then(data => {
        setStats(data);
        setLoading(false);
      });
  }, [user.id]);

  if (loading) return <div className="p-8 text-center">Memuat data...</div>;

  const estimatedSHU = (stats?.totalSpent || 0) * 0.05; // Dummy 5% SHU calculation

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900">Halo, {user.name}</h1>
        <p className="text-slate-500">Berikut adalah ringkasan aktivitas belanja Anda di Koperasi.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
              <ShoppingBag size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Total Belanja</p>
              <p className="text-2xl font-bold text-slate-900">Rp {stats?.totalSpent.toLocaleString()}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Estimasi SHU</p>
              <p className="text-2xl font-bold text-emerald-600">Rp {estimatedSHU.toLocaleString()}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center">
              <History size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Total Transaksi</p>
              <p className="text-2xl font-bold text-slate-900">{stats?.transactions.length} Kali</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center">
          <h3 className="font-bold text-slate-900">Riwayat Belanja</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">Tanggal</th>
                <th className="px-6 py-4 font-semibold">Unit Usaha</th>
                <th className="px-6 py-4 font-semibold text-right">Jumlah</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {stats?.transactions.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {new Date(t.timestamp).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize
                      ${t.unit === 'wilco' ? 'bg-blue-100 text-blue-800' : 
                        t.unit === 'waserda' ? 'bg-emerald-100 text-emerald-800' : 
                        'bg-orange-100 text-orange-800'}`}>
                      {t.unit}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-900 text-right">
                    Rp {t.amount.toLocaleString()}
                  </td>
                </tr>
              ))}
              {stats?.transactions.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-6 py-10 text-center text-slate-500">Belum ada transaksi</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const CashierDashboard = ({ user }: { user: User }) => {
  const [members, setMembers] = useState<User[]>([]);
  const [selectedMember, setSelectedMember] = useState<number | ''>('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetch('/api/members')
      .then(res => res.json())
      .then(setMembers);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMember || !amount) return;
    
    setLoading(true);
    try {
      const res = await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          member_id: selectedMember,
          cashier_id: user.id,
          amount: parseFloat(amount),
          unit: user.unit
        })
      });
      if (res.ok) {
        setSuccess(true);
        setAmount('');
        setSelectedMember('');
        setTimeout(() => setSuccess(false), 3000);
      }
    } catch (err) {
      alert('Gagal mencatat transaksi');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-slate-900">Kasir Unit {user.unit?.toUpperCase()}</h1>
        <p className="text-slate-500">Catat transaksi belanja anggota untuk perhitungan SHU.</p>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl border border-slate-100 shadow-xl p-8 md:p-10"
      >
        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">Pilih Anggota</label>
            <select 
              value={selectedMember}
              onChange={(e) => setSelectedMember(Number(e.target.value))}
              className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none appearance-none bg-white"
              required
            >
              <option value="">-- Pilih Nama Anggota --</option>
              {members.map(m => (
                <option key={m.id} value={m.id}>{m.name} (@{m.username})</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">Total Belanja (Rp)</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">Rp</span>
              <input 
                type="number" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none text-2xl font-bold"
                placeholder="0"
                required
              />
            </div>
          </div>

          {success && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-4 bg-emerald-50 text-emerald-700 rounded-xl text-center font-medium border border-emerald-100"
            >
              Transaksi Berhasil Dicatat!
            </motion.div>
          )}

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xl transition-all shadow-lg shadow-emerald-900/10 flex items-center justify-center gap-3"
          >
            <PlusCircle size={24} />
            {loading ? 'Menyimpan...' : 'Simpan Transaksi'}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

const AdminDashboard = () => {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/stats')
      .then(res => res.json())
      .then(data => {
        setStats(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-8 text-center">Memuat data...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900">Panel Administrasi</h1>
        <p className="text-slate-500">Ringkasan performa seluruh unit usaha koperasi.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-4">
            <Users size={24} />
          </div>
          <p className="text-sm font-medium text-slate-500">Total Anggota</p>
          <p className="text-3xl font-bold text-slate-900">{stats?.totalMembers}</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-4">
            <TrendingUp size={24} />
          </div>
          <p className="text-sm font-medium text-slate-500">Total Omzet</p>
          <p className="text-3xl font-bold text-slate-900">Rp {stats?.totalTransactions.toLocaleString()}</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center mb-4">
            <PieChart size={24} />
          </div>
          <p className="text-sm font-medium text-slate-500">Estimasi Total SHU</p>
          <p className="text-3xl font-bold text-orange-600">Rp {(stats?.totalTransactions || 0 * 0.1).toLocaleString()}</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-4">
            <LayoutDashboard size={24} />
          </div>
          <p className="text-sm font-medium text-slate-500">Unit Aktif</p>
          <p className="text-3xl font-bold text-slate-900">3 Unit</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8">
          <h3 className="text-xl font-bold text-slate-900 mb-6">Performa Unit Usaha</h3>
          <div className="space-y-6">
            {stats?.unitStats.map(unit => (
              <div key={unit.unit}>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-slate-700 capitalize">{unit.unit}</span>
                  <span className="text-slate-900 font-bold">Rp {unit.total.toLocaleString()}</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3">
                  <div 
                    className={`h-3 rounded-full ${
                      unit.unit === 'wilco' ? 'bg-blue-500' : 
                      unit.unit === 'waserda' ? 'bg-emerald-500' : 
                      'bg-orange-500'
                    }`}
                    style={{ width: `${(unit.total / (stats.totalTransactions || 1)) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 flex flex-col justify-center items-center text-center">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
            <Store size={40} className="text-slate-400" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-2">Manajemen Anggota</h3>
          <p className="text-slate-500 mb-8">Kelola data 300+ anggota koperasi, atur simpanan, dan verifikasi akun.</p>
          <button className="px-6 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all flex items-center gap-2">
            Kelola Anggota <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<'landing' | 'login' | 'dashboard'>('landing');

  const handleLogin = (userData: User) => {
    setUser(userData);
    setView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setView('landing');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar user={user} onLogout={handleLogout} />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {view === 'landing' && (
            <motion.div 
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <LandingPage onLoginClick={() => setView('login')} />
            </motion.div>
          )}

          {view === 'login' && (
            <motion.div 
              key="login"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <LoginPage onLogin={handleLogin} />
            </motion.div>
          )}

          {view === 'dashboard' && user && (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {user.role === 'admin' && <AdminDashboard />}
              {user.role === 'cashier' && <CashierDashboard user={user} />}
              {user.role === 'member' && <MemberDashboard user={user} />}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="bg-white border-t border-slate-100 py-10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-sm">© 2026 Koperasi Digital Terpadu. Seluruh Hak Cipta Dilindungi.</p>
        </div>
      </footer>
    </div>
  );
}
