
import React, { useState, useEffect, useRef } from 'react';
import { Pet, PetSpecies, PetGender, Donation, ExpenseRecord, PaymentMethod, AdoptionApplication, Consultation, User, CenterInfo, Product } from '../types';
import { Plus, Edit2, Trash2, X, Activity, Heart, History, CheckCircle, DollarSign, ClipboardList, Check, MessageSquare, Reply, Mail, Users, Phone, MapPin, Globe, Save, ArrowLeft, Send, ImagePlus, Upload, ShoppingBag } from 'lucide-react';

interface AdminDashboardProps {
  pets: Pet[];
  donations: Donation[];
  expenses: ExpenseRecord[];
  applications: AdoptionApplication[];
  consultations: Consultation[];
  users: User[];
  centerInfo: CenterInfo;
  products: Product[];
  onAddPet: (pet: Pet) => void;
  onUpdatePet: (pet: Pet) => void;
  onDeletePet: (id: string) => void;
  onVerifyDonation: (id: string) => void;
  onDeleteDonation: (id: string) => void;
  onAddExpense: (expense: Omit<ExpenseRecord, 'id'>) => void;
  onDeleteExpense: (id: string) => void;
  onApproveApp: (id: string) => void;
  onRejectApp: (id: string) => void;
  onDeleteApp: (id: string) => void;
  onReplyConsult: (id: string, reply: string) => void;
  onDeleteConsult: (id: string) => void;
  onUpdateCenterInfo: (info: CenterInfo) => void;
  onDeleteProduct: (id: string) => void;
  onLogout: () => void;
  onBackToHome: () => void;
}

type AdminTab = 'pets' | 'applications' | 'consultations' | 'users' | 'donations' | 'expenses' | 'products' | 'settings';

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  pets, donations, expenses, applications, consultations, users, centerInfo, products,
  onAddPet, onUpdatePet, onDeletePet,
  onVerifyDonation, onDeleteDonation,
  onAddExpense, onDeleteExpense,
  onApproveApp, onRejectApp, onDeleteApp,
  onReplyConsult, onDeleteConsult,
  onUpdateCenterInfo,
  onDeleteProduct,
  onLogout,
  onBackToHome
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('pets');
  const [editingPet, setEditingPet] = useState<Pet | null>(null);
  const [isAddingPet, setIsAddingPet] = useState(false);
  const [isAddingExpense, setIsAddingExpense] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [replyingTo, setReplyingTo] = useState<Consultation | null>(null);
  const [replyText, setReplyText] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [petFormData, setPetFormData] = useState<Omit<Pet, 'id'>>({
    name: '', species: PetSpecies.DOG, breed: '', age: '', gender: PetGender.MALE,
    description: '', image: '', tags: [], healthStatus: '健康',
    arrivalDate: new Date().toISOString().split('T')[0], status: 'available'
  });

  const [expenseFormData, setExpenseFormData] = useState<Omit<ExpenseRecord, 'id'>>({
    category: 'food', amount: 0, description: '', date: new Date().toISOString().split('T')[0], paymentMethod: 'wechat'
  });

  const [settingsForm, setSettingsForm] = useState<CenterInfo>(centerInfo);

  useEffect(() => {
    if (editingPet) {
      setPetFormData({ ...editingPet });
    } else if (isAddingPet) {
      setPetFormData({
        name: '', species: PetSpecies.DOG, breed: '', age: '', gender: PetGender.MALE,
        description: '', image: '', tags: ['活泼'], healthStatus: '健康',
        arrivalDate: new Date().toISOString().split('T')[0], status: 'available'
      });
    }
  }, [editingPet, isAddingPet]);

  const handlePetFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!petFormData.image) {
      alert('请上传一张可爱的宠物照片');
      return;
    }
    if (editingPet) {
      onUpdatePet({ ...petFormData, id: editingPet.id });
    } else {
      onAddPet({ ...petFormData, id: `PET-${Date.now()}` });
    }
    setIsAddingPet(false);
    setEditingPet(null);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPetFormData(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const paymentLabels: Record<PaymentMethod, { label: string; color: string }> = {
    wechat: { label: '微信', color: 'bg-green-100 text-green-700' },
    alipay: { label: '支付宝', color: 'bg-blue-100 text-blue-700' },
    cash: { label: '现金', color: 'bg-slate-100 text-slate-700' }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'pets':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-800">在册宠物档案</h2>
              <button type="button" onClick={() => {setIsAddingPet(true); setEditingPet(null);}} className="bg-orange-500 text-white px-5 py-2.5 rounded-xl font-black flex items-center gap-2 shadow-lg text-sm hover:bg-orange-600 active:scale-95 transition-all"><Plus className="h-4 w-4" /> 新增档案</button>
            </div>
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden overflow-x-auto">
              <table className="w-full text-left min-w-[600px]">
                <thead className="bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-widest"><tr><th className="px-6 py-4">基本信息</th><th className="px-6 py-4">品种/年龄</th><th className="px-6 py-4 text-center">状态</th><th className="px-6 py-4 text-right">管理</th></tr></thead>
                <tbody className="divide-y divide-slate-50">
                  {pets.length > 0 ? pets.map(pet => (
                    <tr key={pet.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 flex items-center gap-4">
                        <img src={pet.image} className="w-10 h-10 rounded-lg object-cover bg-slate-100" />
                        <span className="font-bold text-slate-800">{pet.name}</span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600"><div>{pet.breed}</div><div className="text-[10px] text-slate-400 font-bold">{pet.age} • {pet.gender}</div></td>
                      <td className="px-6 py-4 text-center"><span className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase ${pet.status === 'available' ? 'bg-green-100 text-green-700' : pet.status === 'pending' ? 'bg-orange-100 text-orange-700' : 'bg-slate-100 text-slate-500'}`}>{pet.status === 'available' ? '待领养' : pet.status === 'pending' ? '审核中' : '已领养'}</span></td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button type="button" onClick={() => {setEditingPet(pet); setIsAddingPet(true);}} className="p-2 text-slate-400 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-all"><Edit2 className="h-4 w-4" /></button>
                          <button type="button" onClick={() => onDeletePet(pet.id)} className="p-2 text-slate-300 hover:text-red-600 hover:bg-red-50 rounded-lg active:scale-90 transition-all"><Trash2 className="h-4 w-4" /></button>
                        </div>
                      </td>
                    </tr>
                  )) : <tr><td colSpan={4} className="py-20 text-center text-slate-300 font-black uppercase tracking-widest">目前还没有小动物入驻</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'donations':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-800">爱心捐赠核实</h2>
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden overflow-x-auto">
              <table className="w-full text-left min-w-[600px]">
                <thead className="bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-widest"><tr><th className="px-6 py-4">捐赠人</th><th className="px-6 py-4">金额</th><th className="px-6 py-4 text-center">状态</th><th className="px-6 py-4 text-right">管理</th></tr></thead>
                <tbody className="divide-y divide-slate-50">
                  {donations.map(donation => (
                    <tr key={donation.id} className="hover:bg-slate-50/50">
                      <td className="px-6 py-4 font-bold text-slate-800">{donation.donorName}<div className="text-[10px] font-normal text-slate-400">{donation.date}</div></td>
                      <td className="px-6 py-4"><div className="font-black text-orange-600">¥{donation.amount}</div><div className={`text-[9px] px-1.5 py-0.5 rounded inline-block uppercase font-black ${donation.paymentMethod && paymentLabels[donation.paymentMethod] ? paymentLabels[donation.paymentMethod].color : 'bg-slate-100 text-slate-500'}`}>{donation.paymentMethod && paymentLabels[donation.paymentMethod] ? paymentLabels[donation.paymentMethod].label : '未知'}</div></td>
                      <td className="px-6 py-4 text-center"><span className={`px-2 py-1 rounded text-[10px] font-black uppercase ${donation.status === 'verified' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>{donation.status === 'verified' ? '已核实' : '待核实'}</span></td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          {donation.status === 'pending' && <button type="button" onClick={() => onVerifyDonation(donation.id)} className="p-2 text-green-500 hover:bg-green-50 rounded-lg transition-colors"><Check className="h-4 w-4" /></button>}
                          <button type="button" onClick={() => onDeleteDonation(donation.id)} className="p-2 text-slate-300 hover:text-red-600 hover:bg-red-50 rounded-lg active:scale-90 transition-all"><Trash2 className="h-4 w-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'expenses':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-800">中心开支明细</h2>
              <button type="button" onClick={() => setIsAddingExpense(true)} className="bg-slate-900 text-white px-5 py-2.5 rounded-xl font-black flex items-center gap-2 text-sm shadow-lg active:scale-95 transition-all"><Plus className="h-4 w-4" /> 登记开支</button>
            </div>
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden overflow-x-auto">
              <table className="w-full text-left min-w-[600px]">
                <thead className="bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-widest"><tr><th className="px-6 py-4">支出摘要</th><th className="px-6 py-4">金额</th><th className="px-6 py-4">类别</th><th className="px-6 py-4 text-right">管理</th></tr></thead>
                <tbody className="divide-y divide-slate-50">
                  {expenses.map(exp => (
                    <tr key={exp.id}>
                      <td className="px-6 py-4 font-bold text-slate-800">{exp.description}</td>
                      <td className="px-6 py-4 font-black text-slate-900">¥{exp.amount}</td>
                      <td className="px-6 py-4 text-xs font-bold text-slate-500">{exp.category}</td>
                      <td className="px-6 py-4 text-right">
                        <button type="button" onClick={() => onDeleteExpense(exp.id)} className="p-2 text-slate-300 hover:text-red-600 hover:bg-red-50 rounded-lg active:scale-90 transition-all">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'applications':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-800">领养申请审批</h2>
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden overflow-x-auto">
              <table className="w-full text-left min-w-[700px]">
                <thead className="bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-widest"><tr><th className="px-6 py-4">申请人/宠物</th><th className="px-6 py-4">联系方式</th><th className="px-6 py-4 text-center">状态</th><th className="px-6 py-4 text-right">管理</th></tr></thead>
                <tbody className="divide-y divide-slate-50">
                  {applications.length > 0 ? applications.map(app => (
                    <tr key={app.id}>
                      <td className="px-6 py-4 font-bold text-slate-800">{app.applicantName} <div className="text-xs text-orange-500">申请: {app.petName}</div></td>
                      <td className="px-6 py-4 text-sm text-slate-600">{app.contact}</td>
                      <td className="px-6 py-4 text-center"><span className={`px-2 py-1 rounded text-[10px] font-black uppercase ${app.status === 'pending' ? 'bg-orange-100 text-orange-600' : app.status === 'approved' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>{app.status === 'pending' ? '待审核' : app.status === 'approved' ? '已通过' : '未通过'}</span></td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          {app.status === 'pending' && (
                            <>
                              <button type="button" onClick={() => onApproveApp(app.id)} className="p-2 text-green-500 hover:bg-green-50 rounded-lg transition-colors"><Check className="h-4 w-4" /></button>
                              <button type="button" onClick={() => onRejectApp(app.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><X className="h-4 w-4" /></button>
                            </>
                          )}
                          <button type="button" onClick={() => onDeleteApp(app.id)} className="p-2 text-slate-300 hover:text-red-600 hover:bg-red-50 rounded-lg active:scale-90 transition-all"><Trash2 className="h-4 w-4" /></button>
                        </div>
                      </td>
                    </tr>
                  )) : <tr><td colSpan={4} className="py-20 text-center text-slate-300 font-bold uppercase tracking-widest">暂无待处理申请</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'consultations':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-800">日常咨询反馈</h2>
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden overflow-x-auto">
              <table className="w-full text-left min-w-[700px]">
                <thead className="bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-widest"><tr><th className="px-6 py-4">咨询人/宠物</th><th className="px-6 py-4">内容摘要</th><th className="px-6 py-4 text-center">状态</th><th className="px-6 py-4 text-right">管理</th></tr></thead>
                <tbody className="divide-y divide-slate-50">
                  {consultations.map(consult => (
                    <tr key={consult.id}>
                      <td className="px-6 py-4 font-bold text-slate-800">{consult.name} <div className="text-[10px] text-orange-500">关于: {consult.petName}</div></td>
                      <td className="px-6 py-4 text-xs text-slate-600">"{consult.message}"</td>
                      <td className="px-6 py-4 text-center"><span className={`px-2 py-1 rounded text-[10px] font-black uppercase ${consult.status === 'new' ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-500'}`}>{consult.status === 'new' ? '待处理' : '已回复'}</span></td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button type="button" onClick={() => setReplyingTo(consult)} className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"><Reply className="h-4 w-4" /></button>
                          <button type="button" onClick={() => onDeleteConsult(consult.id)} className="p-2 text-slate-300 hover:text-red-600 hover:bg-red-50 rounded-lg active:scale-90 transition-all"><Trash2 className="h-4 w-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'users':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-800">注册用户清单</h2>
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden overflow-x-auto">
              <table className="w-full text-left min-w-[600px]">
                <thead className="bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-widest"><tr><th className="px-6 py-4">昵称</th><th className="px-6 py-4">邮箱</th><th className="px-6 py-4 text-right">加入时间</th></tr></thead>
                <tbody className="divide-y divide-slate-50">
                  {users.map(u => (
                    <tr key={u.id}>
                      <td className="px-6 py-4 font-bold text-slate-800">{u.nickname}</td>
                      <td className="px-6 py-4 text-sm text-slate-500">{u.email}</td>
                      <td className="px-6 py-4 text-right text-xs text-slate-400 font-medium">{u.joinDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'products':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-800">义卖商品管理</h2>
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden overflow-x-auto">
              <table className="w-full text-left min-w-[600px]">
                <thead className="bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-widest"><tr><th className="px-6 py-4">商品信息</th><th className="px-6 py-4">价格/库存</th><th className="px-6 py-4">发布者</th><th className="px-6 py-4 text-right">管理</th></tr></thead>
                <tbody className="divide-y divide-slate-50">
                  {products.map(product => (
                    <tr key={product.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 flex items-center gap-4">
                        <img src={product.image} className="w-10 h-10 rounded-lg object-cover bg-slate-100" />
                        <div>
                          <div className="font-bold text-slate-800">{product.name}</div>
                          <div className="text-[10px] text-slate-400 font-bold uppercase">{product.category}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        <div className="font-black text-orange-600">¥{product.price}</div>
                        <div className="text-[10px] text-slate-400 font-bold">库存: {product.stock}</div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">{product.uploaderName}</td>
                      <td className="px-6 py-4 text-right">
                        <button type="button" onClick={() => onDeleteProduct(product.id)} className="p-2 text-slate-300 hover:text-red-600 hover:bg-red-50 rounded-lg active:scale-90 transition-all">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="max-w-3xl bg-white rounded-[2.5rem] border border-slate-100 shadow-sm p-10">
            <h2 className="text-2xl font-black mb-8 flex items-center gap-3"><Globe className="h-6 w-6 text-orange-500" /> 中心资料管理</h2>
            <form onSubmit={(e) => { e.preventDefault(); onUpdateCenterInfo(settingsForm); setSaveSuccess(true); setTimeout(() => setSaveSuccess(false), 3000); }} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">联系热线</label><input type="text" value={settingsForm.phone} onChange={e => setSettingsForm({...settingsForm, phone: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl outline-none focus:border-orange-500 transition-all font-bold" /></div>
                <div className="space-y-2"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">对外邮箱</label><input type="email" value={settingsForm.email} onChange={e => setSettingsForm({...settingsForm, email: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl outline-none focus:border-orange-500 transition-all font-bold" /></div>
              </div>
              <div className="space-y-2"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">公告内容</label><textarea value={settingsForm.announcement} onChange={e => setSettingsForm({...settingsForm, announcement: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl outline-none focus:border-orange-500 transition-all font-bold min-h-[100px] resize-none" /></div>
              {saveSuccess && <div className="p-4 bg-green-50 text-green-600 rounded-xl font-bold">配置同步成功</div>}
              <button type="submit" className="w-full py-5 bg-orange-500 text-white rounded-[2rem] font-black text-xl shadow-xl hover:bg-orange-600 transition-all active:scale-[0.98] flex items-center justify-center gap-3"><Save className="h-6 w-6" /> 更新中心资料</button>
            </form>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
        <div><h1 className="text-3xl font-bold text-slate-900">管理控制台</h1><p className="text-slate-500">温暖家园综合运营系统</p></div>
        <div className="flex gap-3">
          <button onClick={onBackToHome} className="bg-white border border-slate-200 text-slate-600 px-6 py-2.5 rounded-xl font-bold hover:bg-slate-50 flex items-center gap-2 shadow-sm transition-all"><ArrowLeft className="h-4 w-4" /> 返回首页</button>
          <button onClick={onLogout} className="bg-slate-100 text-red-500 px-6 py-2.5 rounded-xl font-bold hover:bg-red-50 shadow-sm transition-all">退出登录</button>
        </div>
      </div>

      <div className="flex flex-wrap gap-1 bg-slate-100 p-1 rounded-2xl mb-10 w-fit shadow-inner">
        {[
          { id: 'pets', label: '宠物档案', icon: Activity }, 
          { id: 'applications', label: '领养审批', icon: ClipboardList, badge: applications.filter(a => a.status === 'pending').length },
          { id: 'consultations', label: '咨询反馈', icon: MessageSquare, badge: consultations.filter(c => c.status === 'new').length },
          { id: 'users', label: '用户管理', icon: Users },
          { id: 'products', label: '商品管理', icon: ShoppingBag },
          { id: 'donations', label: '财务核实', icon: Heart, badge: donations.filter(d => d.status === 'pending').length }, 
          { id: 'expenses', label: '开支流水', icon: History },
          { id: 'settings', label: '中心设置', icon: Globe }
        ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id as AdminTab)} className={`relative flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${activeTab === tab.id ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
            <tab.icon className="h-4 w-4" />{tab.label}
            {tab.badge && tab.badge > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full ring-2 ring-white font-black">{tab.badge}</span>}
          </button>
        ))}
      </div>

      <div className="animate-in fade-in duration-300">{renderTabContent()}</div>

      {/* 宠物档案管理弹窗 */}
      {isAddingPet && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-md" onClick={() => setIsAddingPet(false)}>
          <div className="bg-white w-full max-w-4xl rounded-[3rem] shadow-2xl overflow-hidden relative animate-in zoom-in duration-500 max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <button onClick={() => setIsAddingPet(false)} className="absolute top-8 right-8 p-3 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-500 transition-all z-10"><X className="h-6 w-6" /></button>
            <form onSubmit={handlePetFormSubmit}>
              <div className="h-32 bg-orange-500 flex items-end p-10 text-white">
                <h3 className="text-3xl font-black tracking-tight">{editingPet ? '修改档案' : '录入新成员'}</h3>
              </div>
              <div className="p-10 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {/* 图片上传区域 */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">宠物照片</label>
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className="relative h-64 w-full border-4 border-dashed border-slate-100 rounded-[2.5rem] bg-slate-50/50 flex flex-col items-center justify-center cursor-pointer hover:border-orange-200 hover:bg-orange-50/30 transition-all overflow-hidden group"
                    >
                      {petFormData.image ? (
                        <>
                          <img src={petFormData.image} className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-110" />
                          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                            <Upload className="h-10 w-10 text-white" />
                          </div>
                        </>
                      ) : (
                        <>
                          <ImagePlus className="h-12 w-12 text-slate-200 mb-2 group-hover:text-orange-300 transition-colors" />
                          <p className="text-xs font-black text-slate-300 group-hover:text-orange-400">点击上传照片</p>
                        </>
                      )}
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleImageUpload} 
                        accept="image/*" 
                        className="hidden" 
                      />
                    </div>
                  </div>

                  {/* 基础字段 */}
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">姓名</label><input required type="text" value={petFormData.name} onChange={e => setPetFormData({...petFormData, name: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl outline-none focus:border-orange-500 font-bold" /></div>
                      <div className="space-y-2"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">性别</label><select value={petFormData.gender} onChange={e => setPetFormData({...petFormData, gender: e.target.value as any})} className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl font-bold"><option value={PetGender.MALE}>公</option><option value={PetGender.FEMALE}>母</option></select></div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">品种</label><input required type="text" value={petFormData.breed} onChange={e => setPetFormData({...petFormData, breed: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl font-bold" /></div>
                      <div className="space-y-2"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">年龄</label><input required type="text" value={petFormData.age} onChange={e => setPetFormData({...petFormData, age: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl font-bold" placeholder="如: 1岁" /></div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-2"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">状态</label><select value={petFormData.status} onChange={e => setPetFormData({...petFormData, status: e.target.value as any})} className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl font-bold"><option value="available">待领养</option><option value="pending">审核中</option><option value="adopted">已领养</option></select></div>
                   <div className="space-y-2"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">健康状况</label><input required type="text" value={petFormData.healthStatus} onChange={e => setPetFormData({...petFormData, healthStatus: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl font-bold" /></div>
                </div>

                <div className="space-y-2"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">详细描述</label><textarea required value={petFormData.description} onChange={e => setPetFormData({...petFormData, description: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl outline-none focus:border-orange-500 font-bold min-h-[120px] resize-none" /></div>
                
                <button type="submit" className="w-full py-5 bg-orange-500 text-white rounded-[2rem] font-black text-xl shadow-xl hover:bg-orange-600 active:scale-[0.98] transition-all flex items-center justify-center gap-3"><Save className="h-6 w-6" /> 保存档案</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 咨询回复弹窗 */}
      {replyingTo && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-md" onClick={() => setReplyingTo(null)}>
          <div className="bg-white w-full max-w-lg rounded-[3rem] shadow-2xl relative p-10" onClick={e => e.stopPropagation()}>
            <button onClick={() => setReplyingTo(null)} className="absolute top-8 right-8 p-3 bg-slate-100 rounded-full text-slate-500"><X className="h-6 w-6" /></button>
            <h3 className="text-2xl font-black mb-8 flex items-center gap-3 text-slate-900"><Reply className="h-6 w-6 text-blue-500" /> 回复咨询留言</h3>
            <div className="mb-8 p-6 bg-slate-50 rounded-2xl border border-slate-100"><p className="text-slate-700 italic text-sm font-medium">“{replyingTo.message}”</p></div>
            <form onSubmit={(e) => { e.preventDefault(); onReplyConsult(replyingTo.id, replyText); setReplyingTo(null); setReplyText(''); }} className="space-y-6">
              <textarea required autoFocus value={replyText} onChange={e => setReplyText(e.target.value)} className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:border-blue-500 font-bold h-32 resize-none shadow-inner" placeholder="输入回复内容..." />
              <button type="submit" className="w-full py-5 bg-blue-600 text-white rounded-[2rem] font-black text-xl shadow-xl active:scale-95 flex items-center justify-center gap-3"><Send className="h-5 w-5" /> 发送回复</button>
            </form>
          </div>
        </div>
      )}

      {isAddingExpense && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-md" onClick={() => setIsAddingExpense(false)}>
          <div className="bg-white w-full max-w-lg rounded-[3rem] shadow-2xl relative p-10" onClick={e => e.stopPropagation()}>
            <button onClick={() => setIsAddingExpense(false)} className="absolute top-8 right-8 p-3 bg-slate-100 rounded-full text-slate-500"><X className="h-6 w-6" /></button>
            <h3 className="text-2xl font-black mb-8 flex items-center gap-3 text-slate-900"><DollarSign className="h-6 w-6 text-orange-500" /> 中心开支登记</h3>
            <form onSubmit={(e) => { e.preventDefault(); onAddExpense(expenseFormData); setIsAddingExpense(false); }} className="space-y-6">
              <input required type="text" value={expenseFormData.description} onChange={e => setExpenseFormData({...expenseFormData, description: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl font-bold shadow-inner" placeholder="支出明细" />
              <div className="grid grid-cols-2 gap-6">
                <input required type="number" value={expenseFormData.amount} onChange={e => setExpenseFormData({...expenseFormData, amount: Number(e.target.value)})} className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl font-bold shadow-inner" placeholder="金额" />
                <select value={expenseFormData.category} onChange={e => setExpenseFormData({...expenseFormData, category: e.target.value as any})} className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl font-bold"><option value="food">伙食</option><option value="medical">医疗</option><option value="shelter">环境</option><option value="other">其他</option></select>
              </div>
              <button type="submit" className="w-full py-5 bg-slate-900 text-white rounded-[2rem] font-black text-xl flex items-center justify-center gap-3 active:scale-95 shadow-xl transition-all"><Save className="h-5 w-5" /> 确认登记</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
