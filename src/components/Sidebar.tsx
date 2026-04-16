import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  User, 
  Settings, 
  LogOut,
  GraduationCap
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const navigate = useNavigate();
  const { signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/app/dashboard' },
    { icon: BookOpen, label: 'Ujian', path: '/app/ujian' },
    { icon: User, label: 'Profil', path: '/app/profile' },
    { icon: Settings, label: 'Pengaturan', path: '/app/settings' },
  ];

  return (
    <aside className="w-[240px] bg-sidebar-bg text-white flex flex-col h-screen sticky top-0 shrink-0">
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <span className="font-extrabold text-lg tracking-tight text-brand-primary">SMK PRIMA UNGGUL</span>
        </div>
      </div>

      <nav className="flex-1 py-4 space-y-0">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-3 px-6 py-3 transition-all duration-200 text-sm
              ${isActive 
                ? 'bg-brand-primary text-white font-semibold' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'}
            `}
          >
            <item.icon size={18} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10 text-[11px] text-gray-500">
        <p className="mb-2">Jurusan: TKJ, DKV, AK, BC, MPLB, BD</p>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-2 py-2 w-full text-gray-400 hover:text-red-500 transition-all duration-200"
        >
          <LogOut size={16} />
          <span>Keluar Sistem</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
