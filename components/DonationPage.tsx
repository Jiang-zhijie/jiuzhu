
import React, { useState } from 'react';
import { Heart, TrendingUp, History, PieChart, QrCode, ShieldCheck, Loader2, Server, Check, Wallet, Smartphone } from 'lucide-react';
import { Donation, ExpenseRecord, PaymentMethod } from '../types';

interface DonationPageProps {
  donations: Donation[];
  expenses: ExpenseRecord[];
  onDonate: (donation: Omit<Donation, 'id'>) => void;
}

const DonationPage: React.FC<DonationPageProps> = ({ donations, expenses, onDonate }) => {
  const [amount, setAmount] = useState<number | string>(50);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [donorName, setDonorName] = useState('');
  const [message, setMessage] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('wechat');
  
  const [showQR, setShowQR] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [verifyStep, setVerifyStep] = useState(0);
  
  const [activeTab, setActiveTab] = useState<'details' | 'usage'>('details');

  const presets = [10, 50, 100, 200, 500];

  const handleDonateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    setShowQR(true);
    setTimeout(() => setIsGenerating(false), 1200);
  };

  const handleStartVerify = () => {
    setIsVerifying(true);
    setVerifyStep(0);
    const steps = ["正在连接安全支付网关...", "核对账单详细信息...", "等待银行入账反馈...", "正在上传凭证至待核实列表..."];
    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      if (currentStep < steps.length) {
        setVerifyStep(currentStep);
      } else {
        clearInterval(interval);
        finalizePayment();
      }
    }, 800);
  };

  const finalizePayment = () => {
    setIsVerifying(false);
    setIsVerified(true);
    setTimeout(() => {
      onDonate({
        donorName: isAnonymous ? '匿名人士' : (donorName || '爱心人士'),
        amount: Number(amount),
        date: new Date().toISOString().split('T')[0],
        message: message || '默默支持毛孩子',
        isAnonymous,
        status: 'pending',
        paymentMethod
      });
      setShowQR(false);
      setIsVerified(false);
      setDonorName('');
      setMessage('');
      setIsAnonymous(false);
    }, 1500);
  };

  const verifiedDonations = donations.filter(d => d.status === 'verified');
  const totalRaised = verifiedDonations.reduce((sum, d) => sum + d.amount, 0);
  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);

  const paymentLabels: Record<PaymentMethod, { label: string; icon: any; color: string }> = {
    wechat: { label: '微信支付', icon: Smartphone, color: 'text-green-600 bg-green-50' },
    alipay: { label: '支付宝', icon: Smartphone, color: 'text-blue-600 bg-blue-50' },
    cash: { label: '现金', icon: Wallet, color: 'text-slate-600 bg-slate-100' }
  };

  const categoryLabels = { food: '伙食改善', medical: '医疗救助', shelter: '环境建设', other: '其他支出' };
  const verifyMessages = ["正在连接安全支付网关...", "核对账单详细信息...", "等待银行入账反馈...", "正在上传至待核实列表..."];

  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">每一份爱心，都让家更温暖</h1>
        <p className="text-slate-500 max-w-2xl mx-auto text-lg">
          您的捐赠将用于流浪动物的口粮与医疗。我们坚持资金流向 100% 透明，后台核实到账后将正式公示。
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden sticky top-24">
            <div className="bg-orange-500 p-6 text-white">
              <h2 className="text-xl font-bold flex items-center gap-2"><Heart className="h-6 w-6" />立即捐赠</h2>
            </div>
            <form onSubmit={handleDonateSubmit} className="p-8 space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">金额 (RMB)</label>
                <div className="grid grid-cols-3 gap-2">
                  {presets.map(p => (
                    <button key={p} type="button" onClick={() => setAmount(p)} className={`py-2.5 rounded-xl font-bold text-sm transition-all border ${amount === p ? 'bg-orange-500 text-white border-orange-500 shadow-md' : 'bg-slate-50 text-slate-600 border-slate-100 hover:border-orange-200'}`}>¥{p}</button>
                  ))}
                  <input type="number" value={typeof amount === 'number' && presets.includes(amount) ? '' : amount} onChange={e => setAmount(e.target.value)} placeholder="自定义" className="w-full text-center py-2.5 bg-slate-50 border border-slate-100 rounded-xl font-bold text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">支付方式</label>
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" onClick={() => setPaymentMethod('wechat')} className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-semibold transition-all ${paymentMethod === 'wechat' ? 'bg-green-50 border-green-500 text-green-700 ring-2 ring-green-50' : 'bg-white border-slate-100 text-slate-500'}`}>微信支付</button>
                  <button type="button" onClick={() => setPaymentMethod('alipay')} className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-semibold transition-all ${paymentMethod === 'alipay' ? 'bg-blue-50 border-blue-500 text-blue-700 ring-2 ring-blue-50' : 'bg-white border-slate-100 text-slate-500'}`}>支付宝</button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">捐赠者称呼</label>
                <input 
                  type="text" 
                  disabled={isAnonymous}
                  value={donorName}
                  onChange={e => setDonorName(e.target.value)}
                  placeholder={isAnonymous ? "匿名人士" : "请输入您的姓名"} 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 disabled:opacity-50" 
                />
              </div>

              <div className="flex items-center gap-2 py-1">
                <input 
                  type="checkbox" 
                  id="anonymous-check" 
                  checked={isAnonymous}
                  onChange={e => setIsAnonymous(e.target.checked)}
                  className="w-4 h-4 accent-orange-500 rounded" 
                />
                <label htmlFor="anonymous-check" className="text-xs text-slate-500 cursor-pointer select-none">使用匿名身份捐赠（信息不公开显示）</label>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">爱心寄语</label>
                <textarea 
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="给毛孩子留句话吧..." 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 resize-none h-20"
                />
              </div>

              <button type="submit" className="w-full py-4 bg-orange-500 text-white rounded-2xl font-bold text-lg shadow-xl shadow-orange-200 hover:bg-orange-600 transition-all transform hover:scale-[1.01] mt-2">
                确认支付 ¥{amount}
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-6">
              <div className="bg-orange-100 p-4 rounded-2xl animate-pulse"><TrendingUp className="h-8 w-8 text-orange-600" /></div>
              <div><p className="text-slate-500 text-sm font-medium">累计已核实到账</p><p className="text-3xl font-bold text-slate-900 tabular-nums">¥{totalRaised.toLocaleString()}</p></div>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-6">
              <div className="bg-blue-100 p-4 rounded-2xl"><ShieldCheck className="h-8 w-8 text-blue-600" /></div>
              <div><p className="text-slate-500 text-sm font-medium">累计已公开支出</p><p className="text-3xl font-bold text-slate-900">¥{totalSpent.toLocaleString()}</p></div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="flex border-b border-slate-100">
              <button onClick={() => setActiveTab('details')} className={`flex-1 py-5 text-sm font-bold flex items-center justify-center gap-2 transition-all ${activeTab === 'details' ? 'text-orange-600 bg-orange-50/50' : 'text-slate-500'}`}><History className="h-4 w-4" />核实明细</button>
              <button onClick={() => setActiveTab('usage')} className={`flex-1 py-5 text-sm font-bold flex items-center justify-center gap-2 transition-all ${activeTab === 'usage' ? 'text-orange-600 bg-orange-50/50' : 'text-slate-500'}`}><PieChart className="h-4 w-4" />支出明细</button>
            </div>
            <div className="p-6">
              {activeTab === 'details' ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead><tr className="text-xs text-slate-400 uppercase tracking-wider"><th className="pb-4 px-4 font-semibold">捐赠者</th><th className="pb-4 px-4 font-semibold">方式</th><th className="pb-4 px-4 font-semibold">金额</th><th className="pb-4 px-4 font-semibold">日期</th></tr></thead>
                    <tbody className="divide-y divide-slate-50">
                      {verifiedDonations.length > 0 ? verifiedDonations.map(d => (
                        <tr key={d.id} className="text-sm hover:bg-slate-50/50 transition-colors">
                          <td className="py-4 px-4">
                            <div className="font-bold text-slate-800">{d.donorName}</div>
                            {d.message && <div className="text-[10px] text-slate-400 italic truncate max-w-[150px]">{d.message}</div>}
                          </td>
                          <td className="py-4 px-4">
                            <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-lg text-[10px] font-bold ${paymentLabels[d.paymentMethod].color}`}>
                              {paymentLabels[d.paymentMethod].label}
                            </span>
                          </td>
                          <td className="py-4 px-4 font-bold text-orange-600">¥{d.amount}</td>
                          <td className="py-4 px-4 text-slate-500">{d.date}</td>
                        </tr>
                      )) : <tr><td colSpan={4} className="py-10 text-center text-slate-400 italic">暂无已核实记录</td></tr>}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead><tr className="text-xs text-slate-400 uppercase tracking-wider"><th className="pb-4 px-4 font-semibold">摘要</th><th className="pb-4 px-4 font-semibold">支付方式</th><th className="pb-4 px-4 font-semibold">金额</th><th className="pb-4 px-4 font-semibold">日期</th></tr></thead>
                    <tbody className="divide-y divide-slate-50">
                      {expenses.map(e => (
                        <tr key={e.id} className="text-sm">
                          <td className="py-4 px-4 font-medium">{e.description}</td>
                          <td className="py-4 px-4">
                            <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-lg text-[10px] font-bold ${paymentLabels[e.paymentMethod].color}`}>
                              {paymentLabels[e.paymentMethod].label}
                            </span>
                          </td>
                          <td className="py-4 px-4 font-bold text-slate-900">¥{e.amount}</td>
                          <td className="py-4 px-4 text-slate-500">{e.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {showQR && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md">
          <div className="bg-white w-full max-w-sm rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in duration-300">
            {isVerified ? (
              <div className="p-12 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"><Check className="h-10 w-10 text-green-600" /></div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">款项已提交</h3>
                <p className="text-slate-500 text-sm">感谢您的爱心！管理员核实后该笔记录将正式出现在公示明细中。</p>
              </div>
            ) : isVerifying ? (
              <div className="p-10 text-center">
                <div className="mx-auto w-24 h-24 rounded-full border-4 border-slate-100 border-t-orange-500 animate-spin mb-8 flex items-center justify-center"><Server className="h-8 w-8 text-slate-300" /></div>
                <h3 className="text-xl font-bold mb-4">正在同步凭据</h3>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-4"><div className="h-full bg-orange-500 transition-all duration-700" style={{ width: `${(verifyStep + 1) * 25}%` }}></div></div>
                <p className="text-xs font-medium text-slate-400">{verifyMessages[verifyStep]}</p>
              </div>
            ) : (
              <>
                <div className={`p-6 text-center ${paymentMethod === 'wechat' ? 'bg-green-500' : 'bg-blue-600'} text-white`}>
                  <h3 className="text-xl font-bold">扫描二维码支付</h3><p className="opacity-80 text-sm">爱心捐赠 ¥{amount}</p>
                </div>
                <div className="p-8 text-center">
                  <div className={`mx-auto w-52 h-52 rounded-2xl border-2 flex items-center justify-center mb-6 ${paymentMethod === 'wechat' ? 'border-green-100 bg-green-50/30' : 'border-blue-100 bg-blue-50/30'}`}>
                    {isGenerating ? <Loader2 className="h-10 w-10 animate-spin text-slate-300" /> : <QrCode className={`h-40 w-40 ${paymentMethod === 'wechat' ? 'text-green-600' : 'text-blue-600'}`} />}
                  </div>
                  {!isGenerating && <button onClick={handleStartVerify} className={`w-full py-4 rounded-2xl font-bold text-white transition-all shadow-lg ${paymentMethod === 'wechat' ? 'bg-green-500 hover:bg-green-600' : 'bg-blue-600 hover:bg-blue-700'}`}>我已完成支付</button>}
                  {!isGenerating && <button onClick={() => setShowQR(false)} className="mt-4 text-xs text-slate-400 font-medium hover:text-slate-600">取消支付</button>}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default DonationPage;
