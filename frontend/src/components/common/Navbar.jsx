import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FiMenu, FiLogOut } from 'react-icons/fi';

const Navbar = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-100 bg-white/60 backdrop-blur-md px-6 md:px-8">
      {/* Welcome Greeting & Brand */}
      <div className="flex items-center gap-4">
        {/* Project Name */}
        <span className="text-base font-black tracking-tight text-slate-800 dark:text-slate-100 pr-4 border-r border-slate-200">
          Securize<span className="text-sky-500 font-extrabold">Vault</span>
        </span>
        <div>
          <h2 className="text-[11px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">Welcome Back 👋,</h2>
          <p className="text-base font-black text-slate-800">{user?.username || 'Student'}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200/70 transition-all active:scale-95 cursor-pointer"
          title="Log Out"
        >
          <FiLogOut size={15} />
          <span>Logout</span>
        </button>

        {/* Mobile Menu Trigger */}
        <button 
          onClick={toggleSidebar} 
          className="p-2 text-slate-600 rounded-xl hover:bg-slate-100 md:hidden"
        >
          <FiMenu size={20} />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
