
import React, { useState } from 'react';
import { Menu, X, Settings, PhoneCall, User, LogOut, ChevronDown, UserCircle, ShoppingBag } from 'lucide-react';
import { User as UserType } from '../types';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  currentUser: UserType | null;
  onLogout: () => void;
  onShowLogin: () => void;
}

const Logo: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <div className="relative flex-shrink-0">
      <svg width="60" height="60" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-sm">
        <path d="M10 55L60 15L110 55V105H10V55Z" fill="#FEF08A" stroke="#1E293B" strokeWidth="6" strokeLinejoin="round"/>
        <path d="M10 55L60 15L110 55" stroke="#1E293B" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="45" cy="75" r="15" fill="white" stroke="#1E293B" strokeWidth="3"/>
        <circle cx="40" cy="72" r="2" fill="#1E293B"/>
        <circle cx="50" cy="72" r="2" fill="#1E293B"/>
        <path d="M43 80C43 80 44 82 45 82C46 82 47 80 47 80" stroke="#1E293B" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="75" cy="75" r="15" fill="white" stroke="#1E293B" strokeWidth="3"/>
        <circle cx="70" cy="72" r="2" fill="#1E293B"/>
        <circle cx="80" cy="72" r="2" fill="#1E293B"/>
        <path d="M73 80C73 80 74 82 75 82C76 82 77 80 77 80" stroke="#1E293B" strokeWidth="2" strokeLinecap="round"/>
        <path d="M35 65C35 65 32 60 35 58C38 56 42 60 42 60" stroke="#1E293B" strokeWidth="3" strokeLinecap="round"/>
        <path d="M85 65C85 65 88 60 85 58C82 56 78 60 78 60" stroke="#1E293B" strokeWidth="3" strokeLinecap="round"/>
      </svg>
    </div>
    <div className="flex flex-col">
      <span className="text-2xl font-black text-slate-900 leading-none tracking-tight">流浪动物救助中心</span>
      <span className="text-[11px] font-bold text-slate-500 mt-1 flex items-center gap-1">
        <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span> 以爱为家，终止流浪
      </span>
    </div>
  </div>
);

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage, currentUser, onLogout, onShowLogin }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const navItems = [
    { id: 'home', label: '首页' },
    { id: 'adopt', label: '领养列表' },
    { id: 'shop', label: '爱心义卖' },
    { id: 'contact', label: '联系我们' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-morphism shadow-sm border-b border-white/20 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-24 items-center">
          <div className="flex items-center cursor-pointer group" onClick={() => onNavigate('home')}>
            <Logo className="transition-transform duration-300 group-hover:scale-[1.02]" />
          </div>

          <div className="hidden lg:flex items-center space-x-10">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`relative text-base font-bold transition-all hover:text-orange-500 flex items-center gap-1.5 py-1.5 group ${
                  currentPage === item.id ? 'text-orange-500' : 'text-slate-600'
                }`}
              >
                {item.id === 'contact' && <PhoneCall className="h-4 w-4" />}
                {item.id === 'shop' && <ShoppingBag className="h-4 w-4" />}
                {item.label}
                <span className={`absolute -bottom-1 left-0 h-1 bg-orange-500 rounded-full transition-all duration-300 ${currentPage === item.id ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-6">
            {currentUser ? (
              <div className="relative">
                <button 
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-3 bg-white/50 border border-slate-200 pl-1.5 pr-4 py-1.5 rounded-xl hover:bg-white hover:shadow-sm transition-all duration-300"
                >
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-sm text-white font-bold shadow-inner">
                    {currentUser.avatar || currentUser.nickname.charAt(0).toUpperCase()}
                  </div>
                  <div className="text-left hidden lg:block">
                    <p className="text-xs font-black text-slate-900 leading-tight">{currentUser.nickname}</p>
                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{currentUser.role === 'admin' ? '管理员' : '爱心用户'}</p>
                  </div>
                  <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform duration-300 ${showUserMenu ? 'rotate-180' : ''}`} />
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                    <button 
                      onClick={() => { onNavigate('profile'); setShowUserMenu(false); }}
                      className="w-full text-left px-5 py-3 text-sm font-bold text-slate-700 hover:bg-orange-50 hover:text-orange-600 flex items-center gap-3 transition-colors"
                    >
                      <UserCircle className="h-4 w-4" /> 个人资料
                    </button>
                    {currentUser.role === 'admin' && (
                      <button 
                        onClick={() => { onNavigate('admin'); setShowUserMenu(false); }}
                        className="w-full text-left px-5 py-3 text-sm font-bold text-slate-700 hover:bg-orange-50 hover:text-orange-600 flex items-center gap-3 transition-colors"
                      >
                        <Settings className="h-4 w-4" /> 管理后台
                      </button>
                    )}
                    <div className="h-px bg-slate-100 my-1 mx-4"></div>
                    <button 
                      onClick={() => { onLogout(); setShowUserMenu(false); }}
                      className="w-full text-left px-5 py-3 text-sm font-bold text-red-500 hover:bg-red-50 flex items-center gap-3 transition-colors"
                    >
                      <LogOut className="h-4 w-4" /> 退出登录
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button 
                onClick={onShowLogin}
                className="flex items-center gap-1.5 text-slate-600 font-bold text-sm hover:text-orange-500 transition-colors px-2"
              >
                <User className="h-5 w-5" /> 登录
              </button>
            )}
            
            <button 
              onClick={() => onNavigate('adopt')}
              className="bg-slate-900 text-white px-8 py-3 rounded-2xl text-sm font-black hover:bg-orange-600 transition-all duration-300 shadow-lg hover:-translate-y-0.5"
            >
              立即领养
            </button>
          </div>

          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 p-2 bg-slate-100 rounded-xl"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 p-4 space-y-3 animate-in slide-in-from-top duration-300">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { onNavigate(item.id); setIsOpen(false); }}
              className={`block w-full text-left px-5 py-3 rounded-xl text-lg font-bold ${
                currentPage === item.id ? 'text-orange-500 bg-orange-50' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-4 border-t border-slate-100">
            <button 
              onClick={() => { onNavigate('adopt'); setIsOpen(false); }}
              className="w-full bg-orange-500 text-white py-4 rounded-xl font-black text-lg shadow-lg"
            >
              寻找伙伴
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
