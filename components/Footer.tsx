import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';
import Link from 'next/link';

export const Footer = () => (
  <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
    <div className="container mx-auto px-4">
      <div className="grid md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1">
          <div className="text-2xl font-bold text-white mb-6">CleanKyivPro</div>
          <p className="text-sm leading-relaxed mb-6">
            Професійний клінінг у Києві та області. Працюємо з 2017 року, забезпечуючи ідеальну чистоту та порядок.
          </p>
          <div className="flex space-x-4">
            <Facebook size={20} className="hover:text-white cursor-pointer" />
            <Instagram size={20} className="hover:text-white cursor-pointer" />
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-6">Послуги</h4>
          <ul className="space-y-4 text-sm">
            <li><Link href="/pribirannya-kvartir" className="hover:text-white">Прибирання квартир</Link></li>
            <li><Link href="/pribirannya-pislya-remontu" className="hover:text-white">Після ремонту</Link></li>
            <li><Link href="#" className="hover:text-white">Миття вікон</Link></li>
            <li><Link href="#" className="hover:text-white">Хімчистка меблів</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Компанія</h4>
          <ul className="space-y-4 text-sm">
            <li><Link href="/contacts" className="hover:text-white">Про нас</Link></li>
            <li><Link href="/contacts" className="hover:text-white">Відгуки</Link></li>
            <li><Link href="/contacts" className="hover:text-white">Ціни</Link></li>
            <li><Link href="/contacts" className="hover:text-white">Контакти</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Контакти</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center"><Phone size={16} className="mr-3 text-brand-500" /> +38 (044) 000-00-00</li>
            <li className="flex items-center"><Mail size={16} className="mr-3 text-brand-500" /> info@cleankyiv.pro</li>
            <li className="flex items-center"><MapPin size={16} className="mr-3 text-brand-500" /> м. Київ, вул. Хрещатик, 1</li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between text-xs opacity-50">
        <p>© 2024 CleanKyiv Pro. Всі права захищені.</p>
        <p>Розробка та SEO просування: CleanSEO</p>
      </div>
    </div>
  </footer>
);