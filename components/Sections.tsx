'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, Leaf, Settings, DollarSign, 
  Check, Zap, Users, Droplets, 
  Phone, Mail, MapPin, Star, 
  ArrowRight, Plus, Minus, Info 
} from 'lucide-react';
import { cn } from '../lib/utils';
import Image from 'next/image';

const Icons: any = { Shield, Leaf, Settings, DollarSign, Check, Zap, Users, Droplets };

export const Hero = ({ title, subtitle, cta, image }: any) => (
  <section className="relative min-h-[80vh] flex items-center pt-20">
    <div className="absolute inset-0 z-0">
      <Image src={image} alt={title} fill className="object-cover brightness-50" priority />
    </div>
    <div className="container mx-auto px-4 relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        whileInView={{ opacity: 1, y: 0 }}
        className="max-w-2xl text-white"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-6">{title}</h1>
        <p className="text-xl mb-8 text-gray-200">{subtitle}</p>
        <button className="bg-accent text-gray-900 px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform">
          {cta}
        </button>
      </motion.div>
    </div>
  </section>
);

export const Stats = ({ items }: any) => (
  <section className="bg-brand-600 py-12 text-white">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {items.map((item: any, idx: number) => (
          <div key={idx} className="text-center">
            <div className="text-3xl md:text-4xl font-bold mb-2">{item.value}</div>
            <div className="text-sm md:text-base opacity-80">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const Features = ({ title, items }: any) => (
  <section className="section-padding bg-white">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">{title}</h2>
      <div className="grid md:grid-cols-4 gap-8">
        {items.map((item: any, idx: number) => {
          const Icon = Icons[item.icon] || Info;
          return (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-brand-50 hover:shadow-xl transition-shadow"
            >
              <div className="w-12 h-12 bg-brand-500 rounded-lg flex items-center justify-center text-white mb-4">
                <Icon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export const Services = ({ title, items }: any) => (
  <section className="section-padding bg-gray-50">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold mb-12">{title}</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item: any, idx: number) => (
          <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{item.description}</p>
              <div className="text-brand-600 font-bold mb-4">{item.price}</div>
              <a href={item.link} className="text-sm font-semibold flex items-center text-gray-900 hover:text-brand-600">
                Детальніше <ArrowRight size={16} className="ml-1" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const Calculator = ({ title }: any) => {
  const [rooms, setRooms] = useState(1);
  const basePrice = 800;
  const currentPrice = basePrice + (rooms - 1) * 400;

  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-brand-50 rounded-3xl p-8 md:p-12 border border-brand-100">
          <h2 className="text-3xl font-bold mb-8">{title}</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="mb-6">
                <label className="block text-sm font-medium mb-4">Кількість кімнат</label>
                <div className="flex items-center space-x-4">
                  <button onClick={() => setRooms(Math.max(1, rooms - 1))} className="w-10 h-10 bg-white rounded-full flex items-center justify-center border shadow-sm">
                    <Minus size={20} />
                  </button>
                  <span className="text-2xl font-bold w-12 text-center">{rooms}</span>
                  <button onClick={() => setRooms(rooms + 1)} className="w-10 h-10 bg-white rounded-full flex items-center justify-center border shadow-sm">
                    <Plus size={20} />
                  </button>
                </div>
              </div>
              <div className="space-y-4">
                 <div className="flex items-center space-x-2">
                    <input type="checkbox" className="w-4 h-4" />
                    <span>Помити вікна (+300 грн)</span>
                 </div>
                 <div className="flex items-center space-x-2">
                    <input type="checkbox" className="w-4 h-4" />
                    <span>Помити духовку (+150 грн)</span>
                 </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm text-center border">
              <div className="text-sm text-gray-500 mb-2">Орієнтовна вартість</div>
              <div className="text-5xl font-bold text-brand-600 mb-6">{currentPrice} грн</div>
              <button className="w-full bg-brand-600 text-white py-4 rounded-xl font-bold hover:bg-brand-700 transition-colors">
                Замовити зараз
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Comparison = ({ title, items }: any) => (
  <section className="section-padding bg-white">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">{title}</h2>
      <div className="grid md:grid-cols-2 gap-12">
        {items.map((item: any, idx: number) => (
          <div key={idx} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-video rounded-xl overflow-hidden shadow-inner">
                <Image src={item.before} alt="Before" fill className="object-cover" />
                <div className="absolute top-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded">До</div>
              </div>
              <div className="relative aspect-video rounded-xl overflow-hidden shadow-inner">
                <Image src={item.after} alt="After" fill className="object-cover" />
                <div className="absolute top-2 left-2 bg-brand-500 text-white text-xs px-2 py-1 rounded">Після</div>
              </div>
            </div>
            <p className="text-center font-medium text-gray-700">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const FAQ = ({ title, items }: any) => (
  <section className="section-padding bg-white">
    <div className="container mx-auto px-4 max-w-3xl">
      <h2 className="text-3xl font-bold mb-12 text-center">{title}</h2>
      <div className="space-y-4">
        {items.map((item: any, idx: number) => (
          <details key={idx} className="group border rounded-xl overflow-hidden">
            <summary className="list-none p-6 flex justify-between items-center cursor-pointer font-bold bg-white hover:bg-gray-50">
              {item.question}
              <Plus size={20} className="group-open:rotate-45 transition-transform" />
            </summary>
            <div className="p-6 pt-0 text-gray-600 border-t">
              {item.answer}
            </div>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export const Reviews = ({ title, items }: any) => (
  <section className="section-padding bg-brand-50">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">{title}</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {items.map((item: any, idx: number) => (
          <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm">
            <div className="flex mb-4">
              {[...Array(item.rating)].map((_, i) => <Star key={i} size={16} fill="#facc15" color="#facc15" />)}
            </div>
            <p className="text-lg mb-6 italic">\"{item.text}\"</p>
            <div className="flex justify-between items-center">
              <span className="font-bold">{item.name}</span>
              <span className="text-sm text-gray-400">{item.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const CTA = ({ title, subtitle, buttonText }: any) => (
  <section className="section-padding bg-brand-600 text-white text-center">
    <div className="container mx-auto px-4 max-w-2xl">
      <h2 className="text-4xl font-bold mb-6">{title}</h2>
      <p className="text-xl mb-10 opacity-90">{subtitle}</p>
      <button className="bg-white text-brand-600 px-10 py-5 rounded-full font-bold text-xl hover:bg-gray-100 transition-colors shadow-lg">
        {buttonText}
      </button>
    </div>
  </section>
);

export const Checklist = ({ title, zones }: any) => (
  <section className="section-padding bg-white">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold text-center mb-16">{title}</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {zones.map((zone: any, idx: number) => (
          <div key={idx} className="border p-8 rounded-2xl">
            <h3 className="text-xl font-bold mb-6 text-brand-600">{zone.name}</h3>
            <ul className="space-y-3">
              {zone.tasks.map((task: string, tIdx: number) => (
                <li key={tIdx} className="flex items-start">
                  <Check size={18} className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">{task}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);