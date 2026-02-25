
import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { CenterInfo } from '../types';

interface FooterProps {
  centerInfo: CenterInfo;
  onNavigate: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ centerInfo, onNavigate }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-6 cursor-pointer group" onClick={() => onNavigate('home')}>
              <svg width="48" height="48" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="brightness-0 invert opacity-70 group-hover:opacity-100 transition-opacity">
                <path d="M10 55L60 15L110 55V105H10V55Z" fill="white" stroke="white" strokeWidth="6"/>
                <circle cx="45" cy="75" r="15" fill="black"/>
                <circle cx="75" cy="75" r="15" fill="black"/>
              </svg>
              <div className="flex flex-col">
                <span className="text-xl font-black text-white leading-none">温暖家园</span>
                <span className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest font-bold">流浪动物救助中心</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              {centerInfo.announcement || '我们相信每一个生命都值得被温柔以待。作为一家非营利性流浪动物收养机构，我们致力于为无家可归的小生命寻找永远的避风港。'}
            </p>
            <div className="flex space-x-4">
              <button className="p-2 bg-slate-800 rounded-full hover:bg-orange-500 transition-colors text-white">
                <Facebook className="h-5 w-5" />
              </button>
              <button className="p-2 bg-slate-800 rounded-full hover:bg-orange-500 transition-colors text-white">
                <Instagram className="h-5 w-5" />
              </button>
              <button className="p-2 bg-slate-800 rounded-full hover:bg-orange-500 transition-colors text-white">
                <Twitter className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">快速链接</h4>
            <ul className="space-y-4 text-sm">
              <li><button onClick={() => onNavigate('adopt')} className="hover:text-orange-500 transition-colors">如何领养</button></li>
              <li><button onClick={() => onNavigate('adopt')} className="hover:text-orange-500 transition-colors">领养指南</button></li>
              <li><button onClick={() => onNavigate('contact')} className="hover:text-orange-500 transition-colors">捐赠方式</button></li>
              <li><button onClick={() => onNavigate('contact')} className="hover:text-orange-500 transition-colors">联系中心</button></li>
              <li><button onClick={() => onNavigate('home')} className="hover:text-orange-500 transition-colors">常见问题</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">领养类别</h4>
            <ul className="space-y-4 text-sm">
              <li><button onClick={() => onNavigate('adopt')} className="hover:text-orange-500 transition-colors">寻找汪星人</button></li>
              <li><button onClick={() => onNavigate('adopt')} className="hover:text-orange-500 transition-colors">寻找喵星人</button></li>
              <li><button onClick={() => onNavigate('adopt')} className="hover:text-orange-500 transition-colors">老年宠物领养</button></li>
              <li><button onClick={() => onNavigate('adopt')} className="hover:text-orange-500 transition-colors">急需领养</button></li>
              <li><button onClick={() => onNavigate('home')} className="hover:text-orange-500 transition-colors">领养故事</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">联系我们</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center">
                <Phone className="h-4 w-4 mr-3 text-orange-500" />
                <span>{centerInfo.phone}</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-4 w-4 mr-3 text-orange-500" />
                <span className="break-all">{centerInfo.email}</span>
              </li>
              <li className="flex items-start">
                <MapPin className="h-4 w-4 mr-3 mt-1 text-orange-500" />
                <span>{centerInfo.address}</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>© 2024 流浪动物救助中心 - 温暖家园. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <button className="hover:text-white transition-colors">隐私政策</button>
            <button className="hover:text-white transition-colors">服务条款</button>
            <button className="hover:text-white transition-colors">Cookie设置</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
