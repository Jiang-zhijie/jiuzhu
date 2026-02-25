
import React, { useState } from 'react';
import { Heart, TrendingUp, ShieldCheck, Phone, Mail, MapPin, Clock, QrCode, Loader2, Check, X } from 'lucide-react';
import { Donation, ExpenseRecord, PaymentMethod, CenterInfo } from '../types';

interface ContactPageProps {
  donations: Donation[];
  expenses: ExpenseRecord[];
  onDonate: (donation: Omit<Donation, 'id'>) => void;
  centerInfo: CenterInfo;
}

const ContactPage: React.FC<ContactPageProps> = ({ donations, expenses, onDonate, centerInfo }) => {
  const [amount, setAmount] = useState<number | string>(50);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [donorName, setDonorName] = useState('');
  const [message, setMessage] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('wechat');
  const [activeTab, setActiveTab] = useState<'details' | 'usage'>('details');
  
  // 支付模拟状态
  const [showQR, setShowQR] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success'>('idle');

  const presets = [10, 50, 100, 200, 500];

  const handleDonateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentStatus('idle');
    setShowQR(true);
  };

  const handleConfirmPaid = () => {
    setPaymentStatus('processing');
    // 模拟支付确认过程
    setTimeout(() => {
      setPaymentStatus('success');
      // 记录到系统
      onDonate({ 
        donorName: isAnonymous ? '匿名人士' : (donorName || '爱心人士'), 
        amount: Number(amount), 
        date: new Date().toISOString().split('T')[0], 
        message: message || '支持', 
        isAnonymous, 
        status: 'pending', 
        paymentMethod 
      });
      // 延迟关闭弹窗
      setTimeout(() => {
        setShowQR(false);
        setPaymentStatus('idle');
        setDonorName('');
        setMessage('');
      }, 2000);
    }, 1500);
  };

  const handleScrollToDonate = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('donation-section');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const verifiedDonations = donations.filter(d => d.status === 'verified');
  const totalRaised = verifiedDonations.reduce((sum, d) => sum + d.amount, 0);
  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-20">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black text-slate-900 mb-4 tracking-tight">联系我们</h1>
          <p className="text-slate-500 text-xl font-medium max-w-2xl mx-auto">
            {centerInfo.announcement || '期待您的联系。'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Phone, title: "服务热线", content: centerInfo.phone, sub: centerInfo.hours, color: "text-orange-500 bg-orange-50", link: `tel:${centerInfo.phone.replace(/-/g, '')}` },
            { icon: Mail, title: "电子邮箱", content: centerInfo.email, sub: "24小时内回复", color: "text-blue-500 bg-blue-50", link: `mailto:${centerInfo.email}` },
            { icon: MapPin, title: "中心地址", content: centerInfo.address, sub: "点击支持我们", color: "text-green-500 bg-green-50", onClick: handleScrollToDonate },
            { icon: Clock, title: "开放时间", content: centerInfo.hours, sub: "节假日正常接待", color: "text-purple-500 bg-purple-50", onClick: handleScrollToDonate },
          ].map((item, idx) => (
            <a key={idx} href={item.link || '#'} onClick={item.onClick} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-lg transition-all group">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform ${item.color}`}>
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">{item.title}</h3>
              <p className="text-lg font-black text-slate-900 mb-0.5">{item.content}</p>
              <p className="text-xs text-slate-400 font-medium">{item.sub}</p>
            </a>
          ))}
        </div>
      </div>

      <div id="donation-section" className="h-px bg-slate-200 mb-20"></div>

      <div className="text-center mb-12">
        <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">支持毛孩子</h2>
        <p className="text-slate-500 max-w-xl mx-auto text-lg font-medium">您的捐赠将用于流浪动物的口粮与医疗。</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-16">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden sticky top-28">
            <div className="bg-orange-500 p-6 text-white text-center">
              <h2 className="text-xl font-black flex items-center justify-center gap-2"><Heart className="h-5 w-5" />立即捐赠</h2>
            </div>
            <form onSubmit={handleDonateSubmit} className="p-8 space-y-6">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">金额 (RMB)</label>
                <div className="grid grid-cols-3 gap-2.5">
                  {presets.map(p => (
                    <button key={p} type="button" onClick={() => setAmount(p)} className={`py-3 rounded-xl font-black text-sm transition-all border-2 ${amount === p ? 'bg-orange-500 text-white border-orange-500 shadow-md' : 'bg-slate-50 text-slate-600 border-slate-50 hover:border-orange-200'}`}>¥{p}</button>
                  ))}
                  <input type="number" value={typeof amount === 'number' && presets.includes(amount) ? '' : amount} onChange={e => setAmount(e.target.value)} placeholder="自定义" className="w-full text-center py-3 bg-slate-50 border-2 border-slate-50 rounded-xl font-bold text-sm focus:border-orange-500 outline-none" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">支付方式</label>
                <div className="grid grid-cols-2 gap-2">
                   <button type="button" onClick={() => setPaymentMethod('wechat')} className={`py-3 rounded-xl font-black text-xs border-2 transition-all ${paymentMethod === 'wechat' ? 'bg-green-50 border-green-500 text-green-700' : 'bg-slate-50 text-slate-400 border-slate-50'}`}>微信支付</button>
                   <button type="button" onClick={() => setPaymentMethod('alipay')} className={`py-3 rounded-xl font-black text-xs border-2 transition-all ${paymentMethod === 'alipay' ? 'bg-blue-50 border-blue-500 text-blue-700' : 'bg-slate-50 text-slate-400 border-slate-50'}`}>支付宝</button>
                </div>
              </div>
              <input type="text" disabled={isAnonymous} value={donorName} onChange={e => setDonorName(e.target.value)} placeholder={isAnonymous ? "匿名人士" : "您的姓名"} className="w-full px-5 py-3.5 bg-slate-50 border-2 border-slate-50 rounded-xl font-bold focus:border-orange-500 outline-none" />
              <div className="flex items-center gap-2.5"><input type="checkbox" id="anon-check" checked={isAnonymous} onChange={e => setIsAnonymous(e.target.checked)} className="accent-orange-500" /><label htmlFor="anon-check" className="text-xs text-slate-500 font-bold cursor-pointer">匿名身份</label></div>
              <button type="submit" className="w-full py-5 bg-orange-500 text-white rounded-2xl font-black text-xl shadow-lg active:scale-95 hover:bg-orange-600 transition-all">确认捐赠 ¥{amount}</button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 flex items-center gap-6">
              <div className="bg-orange-100 p-4 rounded-2xl"><TrendingUp className="h-8 w-8 text-orange-600" /></div>
              <div><p className="text-slate-400 text-[10px] font-black uppercase mb-0.5">累计善款</p><p className="text-3xl font-black text-slate-900">¥{totalRaised.toLocaleString()}</p></div>
            </div>
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 flex items-center gap-6">
              <div className="bg-blue-100 p-4 rounded-2xl"><ShieldCheck className="h-8 w-8 text-blue-600" /></div>
              <div><p className="text-slate-400 text-[10px] font-black uppercase mb-0.5">公开支出</p><p className="text-3xl font-black text-slate-900">¥{totalSpent.toLocaleString()}</p></div>
            </div>
          </div>
          <div className="bg-white rounded-[2rem] border border-slate-100 overflow-hidden">
            <div className="flex border-b border-slate-100">
              <button onClick={() => setActiveTab('details')} className={`flex-1 py-5 text-sm font-black ${activeTab === 'details' ? 'text-orange-600 bg-orange-50/20' : 'text-slate-500'}`}>核实明细</button>
              <button onClick={() => setActiveTab('usage')} className={`flex-1 py-5 text-sm font-black ${activeTab === 'usage' ? 'text-orange-600 bg-orange-50/20' : 'text-slate-500'}`}>支出流水</button>
            </div>
            <div className="p-6">
              {activeTab === 'details' ? (
                <table className="w-full text-left">
                  <thead><tr className="text-[10px] text-slate-400 font-black uppercase tracking-widest"><th className="pb-4 px-4">捐赠者</th><th className="pb-4 px-4">金额</th><th className="pb-4 px-4">日期</th></tr></thead>
                  <tbody className="divide-y divide-slate-100">
                    {verifiedDonations.length > 0 ? verifiedDonations.map(d => (
                      <tr key={d.id} className="text-sm">
                        <td className="py-4 px-4 font-bold">{d.donorName}</td>
                        <td className="py-4 px-4 font-black text-orange-600">¥{d.amount}</td>
                        <td className="py-4 px-4 text-slate-500">{d.date}</td>
                      </tr>
                    )) : <tr><td colSpan={3} className="py-12 text-center text-slate-300 font-bold uppercase tracking-widest">暂无已核实到账记录</td></tr>}
                  </tbody>
                </table>
              ) : (
                <table className="w-full text-left">
                  <thead><tr className="text-[10px] text-slate-400 font-black uppercase tracking-widest"><th className="pb-4 px-4">摘要</th><th className="pb-4 px-4">金额</th><th className="pb-4 px-4">日期</th></tr></thead>
                  <tbody className="divide-y divide-slate-100">
                    {expenses.map(e => (
                      <tr key={e.id} className="text-sm">
                        <td className="py-4 px-4 font-bold">{e.description}</td>
                        <td className="py-4 px-4 font-black">¥{e.amount}</td>
                        <td className="py-4 px-4 text-slate-500">{e.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 支付模拟弹窗 */}
      {showQR && (
        // Fix: Use a block statement in onClick to avoid testing void return value for truthiness
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md" onClick={() => { setPaymentStatus('idle'); setShowQR(false); }}>
           <div className="bg-white w-full max-w-sm rounded-[3rem] shadow-2xl overflow-hidden relative p-10 animate-in zoom-in duration-300" onClick={e => e.stopPropagation()}>
              <button onClick={() => setShowQR(false)} className="absolute top-8 right-8 p-2 text-slate-400 hover:text-slate-600"><X className="h-6 w-6" /></button>
              
              {paymentStatus === 'success' ? (
                <div className="text-center py-10 animate-in fade-in zoom-in duration-500">
                   <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6"><Check className="h-10 w-10" /></div>
                   <h3 className="text-2xl font-black text-slate-900 mb-2">款项已提交</h3>
                   <p className="text-slate-500 font-medium">管理员正在快马加鞭核实入账...</p>
                </div>
              ) : paymentStatus === 'processing' ? (
                <div className="text-center py-10">
                   <Loader2 className="h-16 w-16 text-orange-500 animate-spin mx-auto mb-6" />
                   <h3 className="text-xl font-black text-slate-900 mb-2">正在验证账单</h3>
                   <p className="text-slate-400 font-medium">请稍后，正在同步支付网关数据</p>
                </div>
              ) : (
                <div className="text-center">
                   <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8 font-black text-xs uppercase ${paymentMethod === 'wechat' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'}`}>
                      <QrCode className="h-4 w-4" /> 扫描二维码捐赠
                   </div>
                   <div className={`w-48 h-48 mx-auto border-4 rounded-3xl mb-8 flex items-center justify-center ${paymentMethod === 'wechat' ? 'border-green-100 bg-green-50' : 'border-blue-100 bg-blue-50'}`}>
                      <QrCode className={`h-32 w-32 ${paymentMethod === 'wechat' ? 'text-green-600' : 'text-blue-600'}`} />
                   </div>
                   <div className="mb-8">
                      <p className="text-slate-400 text-[10px] font-black uppercase mb-1">捐赠金额</p>
                      <p className="text-4xl font-black text-slate-900">¥{amount}</p>
                   </div>
                   <button onClick={handleConfirmPaid} className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-lg shadow-xl hover:bg-slate-800 transition-all">我已完成支付</button>
                </div>
              )}
           </div>
        </div>
      )}
    </div>
  );
};

export default ContactPage;
