'use client';
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import Link from 'next/link';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Про нас', href: '/contacts' },
    { name: 'Прибирання квартир', href: '/pribirannya-kvartir' },
    { name: 'Після ремонту', href: '/pribirannya-pislya-remontu' },
    { name: 'Контакти', href: '/contacts' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link href="/" className={`text-2xl font-bold ${scrolled ? 'text-brand-600' : 'text-white'}`}>
          CleanKyiv<span className="text-accent">Pro</span>
        </Link>

        <div className="hidden md:flex items-center space-x-8">
          {links.map((link) => (
            <Link key={link.name} href={link.href} className={`font-medium hover:text-accent transition-colors ${scrolled ? 'text-gray-700' : 'text-white'}`}>
              {link.name}
            </Link>
          ))}
          <a href="tel:+380440000000" className="bg-brand-500 text-white px-6 py-2 rounded-full font-bold flex items-center hover:bg-brand-600 transition-colors">
            <Phone size={18} className="mr-2" /> (044) 000-00-00
          </a>
        </div>

        <button className="md:hidden z-50" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
          {isOpen ? <X size={28} className="text-gray-900" /> : <Menu size={28} className={scrolled ? 'text-gray-900' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed top-0 left-0 w-full h-screen bg-white z-40 p-8 md:hidden flex flex-col space-y-6">
           <div className="flex justify-between items-center mb-8">
              <span className="text-2xl font-bold text-brand-600">CleanKyivPro</span>
           </div>
           {links.map((link) => (
            <Link key={link.name} href={link.href} className="text-xl font-bold text-gray-900" onClick={() => setIsOpen(false)}>
              {link.name}
            </Link>
          ))}
          <a href="tel:+380440000000" className="bg-brand-500 text-white px-6 py-4 rounded-xl font-bold text-center">
            Подзвонити нам
          </a>
        </div>
      )}
    </nav>
  );
};