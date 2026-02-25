
import React, { useState } from 'react';
import { Lock, LogIn, AlertCircle, User, X, Mail, ShieldCheck } from 'lucide-react';
import { User as UserType } from '../types';

import { api } from '../services/api';

interface LoginProps {
  onLogin: (user: UserType) => void;
  onCancel: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onCancel }) => {
  const [mode, setMode] = useState<'user' | 'admin'>('user');
  const [nickname, setNickname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const today = new Date().toISOString().split('T')[0];
    
    if (mode === 'admin') {
      try {
        const user = await api.login({ email: 'admin@warmhome.org', password });
        onLogin(user);
      } catch (err) {
        setError('管理员密码错误（演示默认：admin123）');
      }
    } else {
      if (!nickname.trim() || !email.trim()) {
        setError('请填写完整的昵称和邮箱');
        return;
      }

      try {
        // Try login first (using email as password for simple user mode)
        const user = await api.login({ email: email.trim().toLowerCase(), password: 'user123' });
        onLogin(user);
      } catch (err) {
        // If login fails, register as new user
        const newUser: UserType = {
          id: `USER-${Date.now()}`,
          nickname: nickname.trim(),
          email: email.trim().toLowerCase(),
          password: 'user123', // Default password for simple user mode
          role: 'user',
          joinDate: today,
          favorites: []
        };
        try {
          await api.register(newUser);
          onLogin(newUser);
        } catch (regErr) {
          setError('登录或注册失败');
        }
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden relative animate-in zoom-in duration-500">
        <button 
          onClick={onCancel}
          className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-all"
        >
          <X className="h-6 w-6" />
        </button>

        <div className="p-8 pt-12">
          <div className="text-center mb-8">
            <div className={`inline-flex items-center justify-center p-5 rounded-3xl mb-4 ${mode === 'admin' ? 'bg-slate-900 text-white' : 'bg-orange-500 text-white'}`}>
              {mode === 'admin' ? <ShieldCheck className="h-8 w-8" /> : <User className="h-8 w-8" />}
            </div>
            <h2 className="text-3xl font-black text-slate-900">
              {mode === 'admin' ? '管理员入口' : '领养中心登录'}
            </h2>
            <p className="text-slate-500 mt-2 font-medium">输入邮箱即可找回历史记录</p>
          </div>

          <div className="flex bg-slate-100 p-1.5 rounded-2xl mb-8">
            <button 
              onClick={() => { setMode('user'); setError(''); }}
              className={`flex-1 py-2.5 rounded-xl text-sm font-black transition-all ${mode === 'user' ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
            >
              爱心用户
            </button>
            <button 
              onClick={() => { setMode('admin'); setError(''); }}
              className={`flex-1 py-2.5 rounded-xl text-sm font-black transition-all ${mode === 'admin' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
            >
              管理人员
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {mode === 'user' ? (
              <>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">昵称</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <input
                      required
                      type="text"
                      value={nickname}
                      onChange={(e) => setNickname(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all outline-none font-bold"
                      placeholder="您的称呼"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">电子邮箱</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all outline-none font-bold"
                      placeholder="用于识别唯一身份"
                    />
                  </div>
                </div>
              </>
            ) : (
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">管理密码</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    required
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-slate-900/5 focus:border-slate-900 transition-all outline-none font-bold"
                    placeholder="请输入管理密码"
                  />
                </div>
              </div>
            )}

            {error && (
              <div className="flex items-center gap-2 text-red-600 bg-red-50 px-4 py-3 rounded-2xl text-xs font-bold animate-in fade-in slide-in-from-top-1">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {error}
              </div>
            )}

            <button
              type="submit"
              className={`w-full py-5 rounded-[2rem] font-black text-lg shadow-xl transition-all active:scale-[0.98] flex items-center justify-center gap-3 mt-4 ${
                mode === 'admin' ? 'bg-slate-900 text-white shadow-slate-200' : 'bg-orange-500 text-white shadow-orange-200 hover:bg-orange-600'
              }`}
            >
              <LogIn className="h-5 w-5" />
              {mode === 'admin' ? '验证并进入后台' : '登录并查看动态'}
            </button>
          </form>
          
          <p className="text-center text-[10px] text-slate-300 font-bold uppercase mt-8 tracking-widest">
            {mode === 'user' ? '系统将根据邮箱自动关联您的所有记录' : '安全加密访问 · 仅限中心员工'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
