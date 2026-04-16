import React from 'react';
import { Bell, Search, User, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <header className="h-16 bg-white border-b border-border-color flex items-center justify-between px-8 sticky top-0 z-10 shrink-0">
      <div className="font-semibold text-base text-text-main">
        Sistem Informasi Ujian Sekolah
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm font-semibold text-text-main">Sigma Farizzy</p>
            <p className="text-[11px] text-text-muted font-medium uppercase tracking-wider">XII TKJ 1 • NIS: 21221001</p>
          </div>
          <button 
            onClick={() => navigate('/')}
            className="bg-brand-soft text-brand-primary border-none px-3.5 py-1.5 rounded-md text-[13px] font-semibold cursor-pointer hover:bg-red-200 transition-colors"
          >
            Keluar
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
