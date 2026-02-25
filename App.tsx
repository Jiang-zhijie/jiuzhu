
import React, { useState, useMemo, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PetCard from './components/PetCard';
import Footer from './components/Footer';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import ContactPage from './components/ContactPage';
import UserProfile from './components/UserProfile';
import ShopPage from './components/ShopPage';
import { MOCK_PETS, MOCK_DONATIONS, MOCK_EXPENSES, INITIAL_CENTER_INFO, MOCK_PRODUCTS } from './constants';
import { Pet, PetSpecies, Donation, ExpenseRecord, AdoptionApplication, Consultation, User, CenterInfo, Product } from './types';
import { api } from './services/api';
import { X, ChevronRight, Bell, Heart, MessageSquare, ShieldCheck } from 'lucide-react';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [showAdoptForm, setShowAdoptForm] = useState(false);
  const [showConsultForm, setShowConsultForm] = useState(false);
  const [adoptFormData, setAdoptFormData] = useState({ name: '', contact: '', reason: '' });
  const [consultFormData, setConsultFormData] = useState({ name: '', contact: '', message: '' });
  const [speciesFilter, setSpeciesFilter] = useState<PetSpecies | 'all'>('all');
  
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [showLogin, setShowLogin] = useState(false);

  const [centerInfo, setCenterInfo] = useState<CenterInfo>(INITIAL_CENTER_INFO);
  const [pets, setPets] = useState<Pet[]>([]);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [expenses, setExpenses] = useState<ExpenseRecord[]>([]);
  const [applications, setApplications] = useState<AdoptionApplication[]>([]);
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  // Initial Data Fetch
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [p, d, e, a, c, pr, ci, u] = await Promise.all([
          api.getPets(),
          api.getDonations(),
          api.getExpenses(),
          api.getApplications(),
          api.getConsultations(),
          api.getProducts(),
          api.getCenterInfo(),
          api.getUsers()
        ]);
        setPets(p);
        setDonations(d);
        setExpenses(e);
        setApplications(a);
        setConsultations(c);
        setProducts(pr);
        setCenterInfo(ci);
        setUsers(u);
      } catch (err) {
        console.error('Failed to fetch data:', err);
      }
    };
    fetchData();

    // Check for saved user session
    const savedUser = localStorage.getItem('warm_home_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  // Persist User Session
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('warm_home_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('warm_home_user');
    }
  }, [currentUser]);

  // Handlers
  const handleDeletePet = useCallback(async (id: string) => {
    if (window.confirm('确定要永久删除这条宠物档案吗？此操作无法恢复。')) {
      try {
        await api.deletePet(id);
        setPets(prev => prev.filter(p => p.id !== id));
      } catch (err) {
        alert('删除失败');
      }
    }
  }, []);

  const handleDeleteDonation = useCallback(async (id: string) => {
    if (window.confirm('确定要删除这笔捐赠记录吗？')) {
      try {
        await api.deleteDonation(id);
        setDonations(prev => prev.filter(d => d.id !== id));
      } catch (err) {
        alert('删除失败');
      }
    }
  }, []);

  const handleDeleteExpense = useCallback(async (id: string) => {
    if (window.confirm('确定要删除这笔支出明细吗？')) {
      try {
        await api.deleteExpense(id);
        setExpenses(prev => prev.filter(e => e.id !== id));
      } catch (err) {
        alert('删除失败');
      }
    }
  }, []);

  const handleDeleteApp = useCallback(async (id: string) => {
    if (window.confirm('确定要彻底移除这条领养申请吗？')) {
      try {
        await api.deleteApplication(id);
        setApplications(prev => prev.filter(a => a.id !== id));
      } catch (err) {
        alert('删除失败');
      }
    }
  }, []);

  const handleDeleteConsult = useCallback(async (id: string) => {
    if (window.confirm('确定要删除这条咨询记录吗？')) {
      try {
        await api.deleteConsultation(id);
        setConsultations(prev => prev.filter(c => c.id !== id));
      } catch (err) {
        alert('删除失败');
      }
    }
  }, []);

  const handleUploadProduct = async (productData: Omit<Product, 'id' | 'uploaderId' | 'uploaderName' | 'uploadDate'>) => {
    if (!currentUser) return;
    const newProduct: Product = {
      ...productData,
      id: `PROD-${Date.now()}`,
      uploaderId: currentUser.id,
      uploaderName: currentUser.nickname,
      uploadDate: new Date().toISOString().split('T')[0]
    };
    try {
      await api.addProduct(newProduct);
      setProducts(prev => [newProduct, ...prev]);
      alert('商品发布成功！');
    } catch (err) {
      alert('发布失败');
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (window.confirm('确定要删除这个商品吗？')) {
      try {
        await api.deleteProduct(id);
        setProducts(prev => prev.filter(p => p.id !== id));
      } catch (err) {
        alert('删除失败');
      }
    }
  };

  const handleToggleFavorite = async (petId: string) => {
    if (!currentUser) {
      setShowLogin(true);
      return;
    }
    const isFavorite = currentUser.favorites.includes(petId);
    try {
      if (isFavorite) {
        await api.removeFavorite(currentUser.id, petId);
        setCurrentUser({ ...currentUser, favorites: currentUser.favorites.filter(id => id !== petId) });
      } else {
        await api.addFavorite(currentUser.id, petId);
        setCurrentUser({ ...currentUser, favorites: [...currentUser.favorites, petId] });
      }
    } catch (err) {
      alert('操作失败');
    }
  };

  const handleAdoptSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) { setShowLogin(true); return; }
    if (!selectedPet) return;

    const newApp: AdoptionApplication = {
      id: `APP-${Date.now()}`,
      userId: currentUser.id,
      petId: selectedPet.id,
      petName: selectedPet.name,
      applicantName: adoptFormData.name,
      contact: adoptFormData.contact,
      address: '在线登记地址',
      reason: adoptFormData.reason,
      date: new Date().toISOString().split('T')[0],
      status: 'pending'
    };

    try {
      await api.addApplication(newApp);
      await api.updatePet({ ...selectedPet, status: 'pending' });
      setApplications(prev => [newApp, ...prev]);
      setPets(prev => prev.map(p => p.id === selectedPet.id ? { ...p, status: 'pending' } : p));
      setShowAdoptForm(false);
      setSelectedPet(null);
      setAdoptFormData({ name: '', contact: '', reason: '' });
      alert('申请已提交！您可以在“个人中心”查看进度。');
    } catch (err) {
      alert('提交失败');
    }
  };

  const handleConsultSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) { setShowLogin(true); return; }
    if (!selectedPet) return;

    const newConsult: Consultation = {
      id: `CON-${Date.now()}`,
      userId: currentUser.id,
      petId: selectedPet.id,
      petName: selectedPet.name,
      name: consultFormData.name,
      contact: consultFormData.contact,
      email: currentUser.email,
      message: consultFormData.message,
      date: new Date().toISOString().split('T')[0],
      status: 'new'
    };

    try {
      await api.addConsultation(newConsult);
      setConsultations(prev => [newConsult, ...prev]);
      setShowConsultForm(false);
      setSelectedPet(null);
      setConsultFormData({ name: '', contact: '', message: '' });
      alert('咨询留言已发送！管理员回复后您可以在“个人中心”查看。');
    } catch (err) {
      alert('发送失败');
    }
  };

  const filteredPets = useMemo(() => {
    let result = pets;
    if (speciesFilter !== 'all') {
      result = result.filter(pet => pet.species === speciesFilter);
    }
    return [...result].sort((a, b) => {
      const order = { 'available': 0, 'pending': 1, 'adopted': 2 };
      return order[a.status as keyof typeof order] - order[b.status as keyof typeof order];
    });
  }, [pets, speciesFilter]);

  const closePetModal = () => {
    setSelectedPet(null);
    setShowAdoptForm(false);
    setShowConsultForm(false);
  };

  const renderContent = () => {
    if (currentPage === 'profile' && currentUser) {
      return (
        <div className="pt-24 bg-slate-50 min-h-screen">
          <UserProfile 
            user={currentUser} 
            pets={pets}
            applications={applications} 
            consultations={consultations} 
            onUpdateProfile={setCurrentUser} 
            onToggleFavorite={handleToggleFavorite}
            onBack={() => setCurrentPage('home')}
            onSelectPet={setSelectedPet}
          />
        </div>
      );
    }
    if (currentPage === 'admin') {
      if (currentUser?.role !== 'admin') {
        return (
          <div className="pt-32 pb-20 text-center h-[60vh] flex flex-col items-center justify-center">
            <div className="bg-orange-50 p-10 rounded-[2.5rem] border border-orange-100 max-w-md shadow-xl">
              <ShieldCheck className="h-16 w-16 text-orange-500 mx-auto mb-6" />
              <h1 className="text-2xl font-black mb-3 text-slate-900">管理权限受限</h1>
              <p className="text-slate-500 mb-8 font-medium">请先使用管理员账号登录。</p>
              <div className="flex gap-4">
                <button onClick={() => setShowLogin(true)} className="bg-orange-500 text-white px-8 py-3.5 rounded-xl font-black shadow-lg">前往登录</button>
                <button onClick={() => setCurrentPage('home')} className="bg-white text-slate-600 border border-slate-200 px-8 py-3.5 rounded-xl font-black">返回首页</button>
              </div>
            </div>
          </div>
        );
      }
      return (
        <div className="pt-20 min-h-screen bg-slate-50/50">
          <AdminDashboard 
            pets={pets} donations={donations} expenses={expenses} applications={applications} consultations={consultations} users={users} centerInfo={centerInfo}
            products={products}
            onAddPet={async (p) => { try { await api.addPet(p); setPets(prev => [p, ...prev]); } catch(e) { alert('添加失败'); } }}
            onUpdatePet={async (p) => { try { await api.updatePet(p); setPets(prev => prev.map(item => item.id === p.id ? p : item)); } catch(e) { alert('更新失败'); } }}
            onDeletePet={handleDeletePet}
            onVerifyDonation={async (id) => { try { await api.verifyDonation(id); setDonations(prev => prev.map(d => d.id === id ? { ...d, status: 'verified' } : d)); } catch(e) { alert('核实失败'); } }}
            onDeleteDonation={handleDeleteDonation}
            onAddExpense={async (e) => { try { const newExp = {...e, id: `EXP-${Date.now()}`}; await api.addExpense(newExp); setExpenses(prev => [newExp, ...prev]); } catch(e) { alert('添加失败'); } }}
            onDeleteExpense={handleDeleteExpense}
            onApproveApp={async (id) => { try { await api.updateApplicationStatus(id, 'approved'); setApplications(prev => prev.map(a => a.id === id ? { ...a, status: 'approved' } : a)); } catch(e) { alert('操作失败'); } }}
            onRejectApp={async (id) => { try { await api.updateApplicationStatus(id, 'rejected'); setApplications(prev => prev.map(a => a.id === id ? { ...a, status: 'rejected' } : a)); } catch(e) { alert('操作失败'); } }}
            onDeleteApp={handleDeleteApp}
            onReplyConsult={async (id, replyText) => { try { await api.replyConsultation(id, replyText); setConsultations(prev => prev.map(c => c.id === id ? { ...c, status: 'replied', reply: replyText } : c)); } catch(e) { alert('回复失败'); } }}
            onDeleteConsult={handleDeleteConsult}
            onUpdateCenterInfo={async (info) => { try { await api.updateCenterInfo(info); setCenterInfo(info); } catch(e) { alert('更新失败'); } }}
            onDeleteProduct={handleDeleteProduct}
            onLogout={() => { setCurrentUser(null); setCurrentPage('home'); }}
            onBackToHome={() => setCurrentPage('home')}
          />
        </div>
      );
    }
    
    if (currentPage === 'contact') return <ContactPage donations={donations} expenses={expenses} onDonate={async (d) => { try { const newDon = {...d, id: `DON-${Date.now()}`}; await api.addDonation(newDon); setDonations(prev => [newDon, ...prev]); } catch(e) { alert('捐赠失败'); } }} centerInfo={centerInfo} />;
    
    if (currentPage === 'shop') return (
      <ShopPage 
        products={products} 
        currentUser={currentUser} 
        onUploadProduct={handleUploadProduct} 
        onDeleteProduct={handleDeleteProduct}
        onShowLogin={() => setShowLogin(true)}
      />
    );

    if (currentPage === 'adopt') return (
      <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <h1 className="text-5xl font-black text-slate-900 mb-3 tracking-tight">寻找你的新家人</h1>
            <p className="text-slate-500 text-xl font-medium">每一个生命都值得被温柔以待</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {['all', PetSpecies.DOG, PetSpecies.CAT].map(val => (
              <button key={val} onClick={() => setSpeciesFilter(val as any)} className={`px-8 py-3 rounded-xl text-sm font-black transition-all ${speciesFilter === val ? 'bg-orange-500 text-white shadow-xl shadow-orange-100' : 'bg-white text-slate-600 border border-slate-200 hover:border-orange-500'}`}>{val === 'all' ? '全部' : val}</button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
          {filteredPets.map(pet => ( 
            <PetCard key={pet.id} pet={pet} onSelect={setSelectedPet} isFavorite={currentUser?.favorites.includes(pet.id) || false} onToggleFavorite={handleToggleFavorite} /> 
          ))}
        </div>
      </div>
    );

    return (
      <>
        <Hero 
          onAction={() => setCurrentPage('adopt')} 
          onDonateAction={() => setCurrentPage('contact')} 
        />
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <h2 className="text-5xl font-black text-slate-900 mb-3 tracking-tighter">最新加入的伙伴</h2>
                <p className="text-slate-500 max-w-md text-xl font-medium">给他们一个重获新生的机会。</p>
              </div>
              <button onClick={() => setCurrentPage('adopt')} className="group flex items-center bg-slate-50 px-8 py-4 rounded-full text-slate-900 font-black hover:bg-orange-500 hover:text-white transition-all shadow-sm">
                查看全部伙伴 <ChevronRight className="h-5 w-5 ml-2 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {pets.slice(0, 3).map(pet => (
                <PetCard key={pet.id} pet={pet} onSelect={setSelectedPet} isFavorite={currentUser?.favorites.includes(pet.id) || false} onToggleFavorite={handleToggleFavorite} />
              ))}
            </div>
          </div>
        </section>
      </>
    );
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-orange-100 selection:text-orange-600">
      <Navbar onNavigate={setCurrentPage} currentPage={currentPage} currentUser={currentUser} onLogout={() => { setCurrentUser(null); setCurrentPage('home'); }} onShowLogin={() => setShowLogin(true)} />
      <main className="flex-grow">{renderContent()}</main>
      <Footer centerInfo={centerInfo} onNavigate={setCurrentPage} />
      {showLogin && <Login onLogin={(user) => { setCurrentUser(user); setShowLogin(false); }} onCancel={() => setShowLogin(false)} />}

      {selectedPet && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md" onClick={closePetModal}>
          <div className="bg-white w-full max-w-5xl rounded-[3rem] overflow-hidden shadow-2xl relative max-h-[95vh] overflow-y-auto animate-in zoom-in duration-300" onClick={e => e.stopPropagation()}>
            <button onClick={closePetModal} className="absolute top-8 right-8 z-20 p-3 bg-white/90 rounded-full border border-slate-200 shadow-lg hover:rotate-90 transition-all"><X className="h-6 w-6 text-slate-800" /></button>
            <div className="grid lg:grid-cols-2 h-full">
              <div className="h-[400px] lg:h-full min-h-[500px] relative">
                <img src={selectedPet.image} alt={selectedPet.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-10 lg:p-16 flex flex-col justify-center bg-white">
                {showAdoptForm ? (
                  <div className="animate-in slide-in-from-right duration-300">
                    <h3 className="text-3xl font-black text-slate-900 mb-8 flex items-center gap-3"><Heart className="h-8 w-8 text-red-500 fill-current" /> 申请领养 {selectedPet.name}</h3>
                    <form onSubmit={handleAdoptSubmit} className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">您的姓名</label>
                        <input required type="text" value={adoptFormData.name} onChange={e => setAdoptFormData({...adoptFormData, name: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl outline-none focus:border-orange-500 transition-all font-bold" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">联系电话/微信</label>
                        <input required type="text" value={adoptFormData.contact} onChange={e => setAdoptFormData({...adoptFormData, contact: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl outline-none focus:border-orange-500 transition-all font-bold" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">领养理由</label>
                        <textarea required value={adoptFormData.reason} onChange={e => setAdoptFormData({...adoptFormData, reason: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl outline-none focus:border-orange-500 transition-all font-bold h-32 resize-none" />
                      </div>
                      <div className="flex gap-4 pt-4">
                        <button type="submit" className="flex-1 bg-orange-500 text-white py-4 rounded-2xl font-black text-lg shadow-lg shadow-orange-200">提交正式申请</button>
                        <button type="button" onClick={() => setShowAdoptForm(false)} className="px-8 border-2 border-slate-100 py-4 rounded-2xl font-black text-slate-400">取消</button>
                      </div>
                    </form>
                  </div>
                ) : showConsultForm ? (
                  <div className="animate-in slide-in-from-right duration-300">
                    <h3 className="text-3xl font-black text-slate-900 mb-8 flex items-center gap-3"><MessageSquare className="h-8 w-8 text-orange-500" /> 咨询关于 {selectedPet.name}</h3>
                    <form onSubmit={handleConsultSubmit} className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">您的姓名</label>
                        <input required type="text" value={consultFormData.name} onChange={e => setConsultFormData({...consultFormData, name: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl outline-none focus:border-orange-500 transition-all font-bold" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">联系电话/微信</label>
                        <input required type="text" value={consultFormData.contact} onChange={e => setConsultFormData({...consultFormData, contact: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl outline-none focus:border-orange-500 transition-all font-bold" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">咨询内容</label>
                        <textarea required value={consultFormData.message} onChange={e => setConsultFormData({...consultFormData, message: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl outline-none focus:border-orange-500 transition-all font-bold h-32 resize-none" placeholder="例如：它的性格比较适合有猫家庭吗？" />
                      </div>
                      <div className="flex gap-4 pt-4">
                        <button type="submit" className="flex-1 bg-orange-500 text-white py-4 rounded-2xl font-black text-lg shadow-lg shadow-orange-200">发送咨询留言</button>
                        <button type="button" onClick={() => setShowConsultForm(false)} className="px-8 border-2 border-slate-100 py-4 rounded-2xl font-black text-slate-400">取消</button>
                      </div>
                    </form>
                  </div>
                ) : (
                  <div className="animate-in fade-in duration-300">
                    <div className="flex items-center gap-4 mb-6">
                      <span className="bg-orange-500 text-white text-[10px] px-5 py-1.5 rounded-full font-black uppercase tracking-widest">{selectedPet.species}</span>
                      <span className="text-slate-400 text-sm font-bold flex items-center gap-2 bg-slate-50 px-4 py-1.5 rounded-full"><Bell className="h-4 w-4" /> {selectedPet.arrivalDate} 入站</span>
                    </div>
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-6xl font-black text-slate-900 tracking-tighter leading-tight">{selectedPet.name}</h2>
                      <button onClick={() => handleToggleFavorite(selectedPet.id)} className={`p-4 rounded-3xl transition-all ${currentUser?.favorites.includes(selectedPet.id) ? 'bg-red-50 text-red-500 shadow-inner' : 'bg-slate-50 text-slate-300 hover:text-red-500'}`}>
                        <Heart className={`h-8 w-8 ${currentUser?.favorites.includes(selectedPet.id) ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-4 mb-10">{[`品种: ${selectedPet.breed}`, `年龄: ${selectedPet.age}`, `性别: ${selectedPet.gender}`].map(attr => (<span key={attr} className="bg-slate-100/50 border border-slate-200/50 px-5 py-2.5 rounded-2xl text-sm font-black text-slate-700">{attr}</span>))}</div>
                    <div className="space-y-10 mb-12">
                      <div><h4 className="font-black text-slate-900 text-xl mb-4">健康档案</h4><p className="text-slate-600 bg-green-50/30 p-6 rounded-3xl border border-green-100/30 font-medium leading-relaxed">{selectedPet.healthStatus}</p></div>
                      <div><h4 className="font-black text-slate-900 text-xl mb-4">性格解析</h4><p className="text-slate-600 leading-relaxed text-xl font-medium">{selectedPet.description}</p></div>
                    </div>
                    <div className="flex gap-4">
                      {selectedPet.status === 'available' ? (
                        <button onClick={() => { if(!currentUser) setShowLogin(true); else setShowAdoptForm(true); }} className="flex-1 bg-orange-500 text-white py-5 rounded-[2rem] font-black text-xl shadow-xl shadow-orange-200 hover:bg-orange-600 transition-all flex items-center justify-center gap-3"><Heart className="h-6 w-6" /> 申请领养</button>
                      ) : (
                        <div className="flex-1 bg-slate-100 text-slate-400 py-5 rounded-[2rem] font-black text-xl text-center">当前不可领养 ({selectedPet.status === 'pending' ? '审核中' : '已领养'})</div>
                      )}
                      <button onClick={() => { if(!currentUser) setShowLogin(true); else setShowConsultForm(true); }} className="px-10 border-2 border-slate-100 py-5 rounded-[2rem] font-black text-slate-600 hover:bg-slate-50">咨询详情</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
