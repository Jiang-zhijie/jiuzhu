
import React, { useState } from 'react';
import { User, AdoptionApplication, Consultation, Pet } from '../types';
import { Mail, User as UserIcon, Calendar, ClipboardList, MessageSquare, CheckCircle, Clock, XCircle, Camera, Save, ArrowLeft, Heart, Trash2, PawPrint, Reply } from 'lucide-react';

interface UserProfileProps {
  user: User;
  pets: Pet[];
  applications: AdoptionApplication[];
  consultations: Consultation[];
  onUpdateProfile: (updatedUser: User) => void;
  onToggleFavorite: (petId: string) => void;
  onBack: () => void;
  onSelectPet: (pet: Pet) => void;
}

const UserProfile: React.FC<UserProfileProps> = ({ user, pets, applications, consultations, onUpdateProfile, onToggleFavorite, onBack, onSelectPet }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState<'favorites' | 'applications' | 'consultations'>('favorites');
  const [formData, setFormData] = useState({ nickname: user.nickname, email: user.email, avatar: user.avatar || '' });

  const myApplications = applications.filter(a => a.userId === user.id);
  const myConsultations = consultations.filter(c => c.userId === user.id);
  const myFavoritePets = pets.filter(p => user.favorites.includes(p.id));

  const avatars = ['🐶', '🐱', '🐰', '🦊', '🐼', '🐨', '🦁', '🐯'];

  const handleSave = () => {
    onUpdateProfile({ ...user, ...formData });
    setIsEditing(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button onClick={onBack} className="flex items-center gap-2 text-slate-400 font-bold hover:text-orange-500 mb-8 transition-colors">
        <ArrowLeft className="h-5 w-5" /> 返回首页
      </button>

      <div className="grid lg:grid-cols-3 gap-10">
        {/* Profile Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 p-10 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-orange-500"></div>
            
            <div className="relative inline-block mb-6">
              <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center text-4xl shadow-inner">
                {formData.avatar || user.nickname.charAt(0).toUpperCase()}
              </div>
              {isEditing && (
                <div className="absolute -bottom-2 -right-2 bg-white p-2 rounded-full shadow-lg border border-slate-100">
                  <Camera className="h-4 w-4 text-orange-500" />
                </div>
              )}
            </div>

            {isEditing ? (
              <div className="space-y-4 text-left">
                <div className="flex justify-center gap-2 mb-4 flex-wrap">
                  {avatars.map(a => (
                    <button 
                      key={a} 
                      onClick={() => setFormData({...formData, avatar: a})}
                      className={`text-2xl p-2 rounded-xl transition-all ${formData.avatar === a ? 'bg-orange-100 scale-110' : 'hover:bg-slate-50'}`}
                    >
                      {a}
                    </button>
                  ))}
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">昵称</label>
                  <input type="text" value={formData.nickname} onChange={e => setFormData({...formData, nickname: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:border-orange-500 outline-none font-bold text-sm" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">电子邮箱</label>
                  <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:border-orange-500 outline-none font-bold text-sm" />
                </div>
                <button onClick={handleSave} className="w-full bg-orange-500 text-white py-3 rounded-xl font-black text-sm shadow-lg shadow-orange-100 flex items-center justify-center gap-2 mt-2">
                  <Save className="h-4 w-4" /> 保存修改
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-black text-slate-900">{user.nickname}</h2>
                <p className="text-slate-400 font-medium text-sm mb-6">{user.email}</p>
                <div className="flex items-center justify-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-8">
                  <Calendar className="h-3 w-3" /> 加入于 {user.joinDate}
                </div>
                <button onClick={() => setIsEditing(true)} className="w-full bg-slate-50 text-slate-600 py-3 rounded-xl font-black text-sm hover:bg-slate-100 transition-colors">
                  修改个人资料
                </button>
              </>
            )}
          </div>

          <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white">
            <h3 className="font-black text-lg mb-6 flex items-center gap-3">
              <Clock className="h-5 w-5 text-orange-500" /> 统计中心
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 p-5 rounded-3xl">
                <p className="text-white/40 text-[10px] font-black uppercase mb-1">收藏宠物</p>
                <p className="text-2xl font-black">{user.favorites.length}</p>
              </div>
              <div className="bg-white/5 p-5 rounded-3xl">
                <p className="text-white/40 text-[10px] font-black uppercase mb-1">领养申请</p>
                <p className="text-2xl font-black">{myApplications.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabbed Records */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex bg-slate-100 p-1.5 rounded-2xl w-fit">
            {[
              { id: 'favorites', label: '我的收藏', icon: Heart },
              { id: 'applications', label: '领养申请', icon: ClipboardList },
              { id: 'consultations', label: '咨询反馈', icon: MessageSquare }
            ].map(tab => (
              <button 
                key={tab.id} 
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-black text-sm transition-all ${activeTab === tab.id ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                <tab.icon className="h-4 w-4" /> {tab.label}
              </button>
            ))}
          </div>

          <div className="animate-in fade-in slide-in-from-top-4 duration-300">
            {activeTab === 'favorites' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {myFavoritePets.length > 0 ? myFavoritePets.map(pet => (
                  <div key={pet.id} className="group bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-lg transition-all flex items-center gap-6 relative">
                    <img 
                      src={pet.image} 
                      className="w-20 h-20 rounded-2xl object-cover cursor-pointer hover:scale-105 transition-transform" 
                      onClick={() => onSelectPet(pet)}
                    />
                    <div className="flex-1">
                      <h4 className="font-black text-slate-900 text-lg cursor-pointer" onClick={() => onSelectPet(pet)}>{pet.name}</h4>
                      <p className="text-xs text-slate-400 font-bold mb-2">{pet.breed} • {pet.age}</p>
                      <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase ${pet.status === 'available' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                        {pet.status === 'available' ? '待领养' : pet.status === 'pending' ? '审批中' : '已领养'}
                      </span>
                    </div>
                    <button 
                      onClick={() => onToggleFavorite(pet.id)}
                      className="p-2.5 bg-slate-50 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                      title="取消收藏"
                    >
                      <Heart className="h-5 w-5 fill-current" />
                    </button>
                  </div>
                )) : (
                  <div className="col-span-full bg-slate-50/50 border-2 border-dashed border-slate-200 rounded-[2.5rem] py-20 flex flex-col items-center justify-center">
                    <Heart className="h-12 w-12 text-slate-200 mb-4" />
                    <p className="text-slate-400 font-bold uppercase tracking-widest">暂无收藏的毛孩子</p>
                    <button onClick={onBack} className="mt-4 text-orange-500 font-black text-sm">去发现心仪伙伴</button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'applications' && (
              <div className="space-y-4">
                {myApplications.length > 0 ? myApplications.map(app => (
                  <div key={app.id} className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center justify-between hover:shadow-md transition-all">
                    <div className="flex items-center gap-5">
                      <div className="bg-orange-50 p-4 rounded-2xl"><PawPrint className="h-6 w-6 text-orange-500" /></div>
                      <div>
                        <h4 className="font-black text-slate-900 text-lg">领养对象: {app.petName}</h4>
                        <p className="text-xs text-slate-400 font-bold">提交时间: {app.date}</p>
                      </div>
                    </div>
                    <div className={`px-5 py-2 rounded-full text-[10px] font-black uppercase flex items-center gap-2 ${
                      app.status === 'pending' ? 'bg-orange-100 text-orange-600' :
                      app.status === 'approved' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                    }`}>
                      {app.status === 'pending' ? <Clock className="h-4 w-4" /> :
                       app.status === 'approved' ? <CheckCircle className="h-4 w-4" /> :
                       <XCircle className="h-4 w-4" />}
                      {app.status === 'pending' ? '审核中' : app.status === 'approved' ? '已批准' : '未通过'}
                    </div>
                  </div>
                )) : (
                  <div className="bg-slate-50/50 border-2 border-dashed border-slate-200 rounded-[2.5rem] py-20 text-center">
                    <ClipboardList className="h-12 w-12 text-slate-200 mx-auto mb-4" />
                    <p className="text-slate-400 font-bold uppercase tracking-widest">暂无领养申请记录</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'consultations' && (
              <div className="space-y-6">
                {myConsultations.length > 0 ? myConsultations.map(c => (
                  <div key={c.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-md transition-all">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <div className="bg-slate-100 p-2 rounded-xl text-slate-400"><MessageSquare className="h-5 w-5" /></div>
                        <h4 className="font-black text-slate-900">关于 {c.petName} 的咨询</h4>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase flex items-center gap-1.5 ${c.status === 'new' ? 'bg-blue-50 text-blue-500' : 'bg-green-50 text-green-500'}`}>
                        {c.status === 'new' ? <Clock className="h-3 w-3" /> : <CheckCircle className="h-3 w-3" />}
                        {c.status === 'new' ? '待中心回复' : '已获得回复'}
                      </span>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">我的提问</div>
                        <p className="text-slate-600 italic text-sm font-medium leading-relaxed">“{c.message}”</p>
                      </div>
                      
                      {c.reply ? (
                        <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100 animate-in slide-in-from-left duration-500">
                          <div className="flex items-center gap-2 mb-2">
                            <Reply className="h-3 w-3 text-blue-500" />
                            <div className="text-[10px] font-black text-blue-500 uppercase tracking-widest">中心回复</div>
                          </div>
                          <p className="text-blue-700 text-sm font-bold leading-relaxed">{c.reply}</p>
                        </div>
                      ) : (
                        <p className="text-xs text-slate-400 italic px-2">中心员工正在快马加鞭处理您的留言，请耐心等待...</p>
                      )}
                    </div>
                    
                    <div className="flex justify-end mt-4">
                      <p className="text-[10px] text-slate-300 font-black uppercase tracking-widest">{c.date}</p>
                    </div>
                  </div>
                )) : (
                  <div className="bg-slate-50/50 border-2 border-dashed border-slate-200 rounded-[2.5rem] py-20 text-center">
                    <MessageSquare className="h-12 w-12 text-slate-200 mx-auto mb-4" />
                    <p className="text-slate-400 font-bold uppercase tracking-widest">暂无咨询互动记录</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
