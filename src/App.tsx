/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Logo } from './components/Logo';
import { 
  TrendingUp, 
  Shield, 
  Clock, 
  ChevronRight, 
  Menu, 
  X, 
  ArrowRight, 
  BarChart3, 
  Settings, 
  Building2, 
  Layers, 
  Smartphone,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Database,
  Cpu,
  Activity,
  Globe,
  ArrowUp,
  Quote,
  Star,
  Handshake,
  History,
  BarChartHorizontal,
  UserCheck,
  Users,
  Rocket,
  Search,
  FileText,
  HelpCircle,
  Plus,
  Minus
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Leistungen', href: '#services' },
    { name: 'Vorteile', href: '#usps' },
    { name: 'Prozess', href: '#process' },
    { name: 'Referenzen', href: '#references' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'py-3 md:py-4' : 'py-6 md:py-8'}`}>
      <div className={`max-w-5xl mx-auto px-4 md:px-6 flex justify-between items-center transition-all duration-500 ${isScrolled ? 'glass rounded-full py-2.5 md:py-3 px-6 md:px-8 shadow-lg shadow-black/5 mx-4 md:mx-auto' : ''}`}>
        <a href="/" className="transition-all duration-500">
          <Logo variant={isScrolled ? 'dark' : 'light'} isScrolled={isScrolled} />
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-[13px] font-medium tracking-tight transition-colors ${isScrolled ? 'text-gray-600 hover:text-brand-red' : 'text-white/70 hover:text-white'}`}
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-4 ml-4">
            <button className={`text-[13px] font-medium transition-colors ${isScrolled ? 'text-gray-600 hover:text-brand-red' : 'text-white/70 hover:text-white'}`}>
              Anmelden
            </button>
            <a href="#request" className="bg-brand-dark text-white px-6 py-2.5 rounded-full text-[13px] font-semibold hover:bg-brand-red transition-all shadow-sm">
              Anfrage
            </a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={`md:hidden flex flex-col gap-1.5 p-2 transition-colors ${isMobileMenuOpen ? 'text-brand-dark' : (isScrolled ? 'text-brand-dark' : 'text-white')}`} 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          <motion.div 
            animate={isMobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
            className={`w-6 h-0.5 transition-colors ${isMobileMenuOpen ? 'bg-brand-dark' : (isScrolled ? 'bg-brand-dark' : 'bg-white')}`}
          />
          <motion.div 
            animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
            className={`w-6 h-0.5 transition-colors ${isMobileMenuOpen ? 'bg-brand-dark' : (isScrolled ? 'bg-brand-dark' : 'bg-white')}`}
          />
          <motion.div 
            animate={isMobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
            className={`w-6 h-0.5 transition-colors ${isMobileMenuOpen ? 'bg-brand-dark' : (isScrolled ? 'bg-brand-dark' : 'bg-white')}`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white z-[60] flex flex-col md:hidden"
          >
            <div className="flex justify-between items-center px-6 py-8">
              <Logo variant="dark" />
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-brand-dark p-2"
              >
                <X size={32} />
              </button>
            </div>
            
            <div className="flex flex-col gap-6 px-6 py-12">
              {navLinks.map((link, idx) => (
                <motion.a 
                  key={link.name} 
                  href={link.href} 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => setIsMobileMenuOpen(false)} 
                  className="text-4xl font-bold tracking-tight text-brand-dark hover:text-brand-red transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>

            <div className="mt-auto p-6 bg-brand-light">
              <div className="flex flex-col gap-4">
                <a href="#request" onClick={() => setIsMobileMenuOpen(false)} className="bg-brand-dark text-white py-6 rounded-full text-center font-bold text-lg shadow-xl shadow-black/10">
                  Anfrage starten
                </a>
                <p className="text-center text-[13px] font-bold text-gray-400 uppercase tracking-widest mt-4">
                  © {new Date().getFullYear()} AGERA Hausverwaltung
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-20 md:pt-20 md:pb-32 overflow-hidden bg-brand-dark">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid-white opacity-10 pointer-events-none"></div>
      
      {/* Background Image with Overlay */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=2070" 
          alt="Moderne Luxusimmobilien" 
          className="w-full h-full object-cover opacity-40 md:opacity-50"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-brand-dark via-brand-dark/95 md:via-brand-dark/90 to-transparent"></div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10 grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-2 text-brand-red px-4 py-1.5 rounded-full bg-brand-red/10 text-[11px] md:text-[12px] font-semibold mb-6 border border-brand-red/20"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-red"></span>
            </span>
            Exklusives Asset Management
          </motion.div>
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-[0.95] mb-8 tracking-tighter">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="block text-gradient mb-2"
            >
              Ihre Immobilie ist eine
            </motion.span>
            <motion.span 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="block text-brand-red relative drop-shadow-[0_0_15px_rgba(197,43,43,0.3)]"
            >
              Kapitalanlage.
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1, delay: 1.2, ease: "easeInOut" }}
                className="absolute -bottom-2 left-0 h-1 bg-brand-red/30 rounded-full"
              />
            </motion.span>
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="block text-gradient mt-2"
            >
              Wir managen sie auch so.
            </motion.span>
          </h1>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="space-y-4 md:space-y-6 mb-8 md:mb-10"
          >
            <p className="text-lg md:text-xl text-white font-medium max-w-xl leading-relaxed">
              Technische und kaufmännische Verwaltung für WEG, Sondereigentum und Mietshäuser in Dresden und Umgebung.
            </p>
            <p className="text-base md:text-lg text-gray-400 max-w-lg leading-relaxed font-light">
              Die meisten Hausverwaltungen reagieren. Wir handeln. Mit datengestützten Entscheidungen, klaren Kennzahlen und einem Blick, der über die nächste Eigentümerversammlung hinausgeht – auf Werterhalt, Wertsteigerung und laufende Rendite Ihrer Immobilie.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 md:gap-6"
          >
            <a href="#request" className="bg-white text-brand-dark px-8 md:px-10 py-4 md:py-5 rounded-full text-[13px] md:text-[14px] font-bold hover:bg-brand-red hover:text-white transition-all flex items-center justify-center gap-2 group shadow-2xl shadow-white/10 overflow-hidden relative">
              <div className="absolute inset-0 animate-shimmer pointer-events-none opacity-20"></div>
              <span className="relative z-10">Anfrage starten</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform relative z-10" />
            </a>
            <a href="#services" className="text-white/70 hover:text-white px-8 md:px-10 py-4 md:py-5 rounded-full border border-white/10 text-[13px] md:text-[14px] font-bold transition-all flex items-center justify-center backdrop-blur-sm hover:bg-white/5">
              Unsere Leistungen
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-12 flex flex-wrap gap-8 items-center"
          >
            {[
              { text: "Fokus Dresden & Umland" },
              { text: "Digitale Infrastruktur" },
              { text: "Transparenz-Garantie" }
            ].map((badge, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-brand-red"></div>
                <span className="text-[12px] font-bold uppercase tracking-widest text-white/50">{badge.text}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block relative"
        >
          {/* Premium Dashboard Card */}
          <div className="relative z-10 glass-dark p-12 rounded-[3rem] shadow-2xl">
            <div className="flex items-center justify-between mb-12 border-b border-white/5 pb-8">
              <div>
                <p className="text-[13px] text-brand-red uppercase tracking-widest font-bold mb-2">Portfolio Übersicht</p>
                <h3 className="text-2xl font-semibold text-white">Agera Portfolio-Register</h3>
              </div>
              <Activity className="text-brand-red" size={24} />
            </div>
            
            <div className="grid grid-cols-2 gap-12 mb-12">
              <div className="space-y-2">
                <p className="text-[13px] text-gray-500 uppercase font-bold tracking-widest">Performance</p>
                <p className="text-5xl font-bold text-white tracking-tighter">+14.2%</p>
              </div>
              <div className="space-y-2">
                <p className="text-[13px] text-gray-500 uppercase font-bold tracking-widest">Objekt-Zustand</p>
                <p className="text-5xl font-bold text-brand-red tracking-tighter">99.2%</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex justify-between text-[13px] text-gray-500 uppercase font-bold tracking-widest">
                <span>Optimierungs-Status</span>
                <span className="text-white">Aktiv</span>
              </div>
              <div className="h-2 bg-white/5 w-full rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: "0%" }}
                  animate={{ width: "75%" }}
                  transition={{ duration: 2, delay: 1, ease: "easeInOut" }}
                  className="h-full bg-brand-red rounded-full"
                />
              </div>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-brand-red/10 blur-[120px] rounded-full"></div>
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-brand-red/10 blur-[120px] rounded-full"></div>
        </motion.div>
      </div>
    </section>
  );
};

const WhyAgera = () => {
  return (
    <section className="bg-brand-light py-20 md:py-32 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
          <div>
            <p className="text-brand-red font-bold uppercase tracking-widest text-[11px] md:text-[13px] mb-4 md:mb-6">Warum AGERA</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 md:mb-8 tracking-tight text-brand-dark leading-tight">
              Neu als Gesellschaft. <br />
              <span className="text-brand-red">Erfahren in der Sache.</span>
            </h2>
            <div className="space-y-4 md:space-y-6 text-gray-600 leading-relaxed font-light text-base md:text-lg">
              <p>
                AGERA Hausverwaltung wurde 2025 gegründet – mit einem klaren Ziel: Eine Infrastruktur zu bauen, die Verwaltung so macht, wie Kapitalanleger sie heute brauchen. Ohne Altsysteme, ohne Schwerfälligkeit.
              </p>
              <p>
                Hinter dem Namen steht jahrzehntelange Branchenerfahrung im Team. Wir kennen jede Facette des Asset-Managements und wissen, worauf es Investoren ankommt.
              </p>
              <div className="bg-white/50 p-6 md:p-8 rounded-[2rem] md:rounded-3xl border border-white mt-8 md:mt-12">
                <h4 className="font-bold text-brand-dark mb-4 tracking-tight">Bewusst Boutique.</h4>
                <p className="text-sm md:text-[15px]">
                  Wir begrenzen unser Portfolio ganz bewusst. Das ist kein Zufall, sondern unser Modell. Wir wollen Qualität vor Quantität setzen und jedem Mandat die Aufmerksamkeit schenken, die ein exklusives Asset verdient.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4 md:gap-6">
            {[
              { 
                icon: <History size={20} className="md:w-6 md:h-6" />, 
                title: "Jahrzehnte Erfahrung", 
                desc: "Tiefes Fachwissen in Verwaltung & Projektentwicklung.",
                value: "Team" 
              },
              { 
                icon: <Smartphone size={20} className="md:w-6 md:h-6" />, 
                title: "Moderne Infrastruktur", 
                desc: "Vollständig digitalisierte Prozesse ab Tag Eins.",
                value: "High-Tech" 
              },
              { 
                icon: <Shield size={20} className="md:w-6 md:h-6" />, 
                title: "DSGVO-Konform", 
                desc: "Höchste Sicherheitsstandards, Hosting in Deutschland.",
                value: "Sicher" 
              },
              { 
                icon: <Clock size={20} className="md:w-6 md:h-6" />, 
                title: "24h Reaktionszeit", 
                desc: "Verbindliche Rückmeldung binnen eines Werktages.",
                value: "SLA" 
              }
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] shadow-xl shadow-black/5 flex items-start gap-4 md:gap-6 group hover:-translate-y-2 transition-all duration-500"
              >
                <div className="w-12 h-12 md:w-14 md:h-14 shrink-0 rounded-xl md:rounded-2xl bg-brand-light flex items-center justify-center text-brand-red group-hover:bg-brand-red group-hover:text-white transition-colors duration-500">
                  {card.icon}
                </div>
                <div>
                  <h5 className="font-bold text-brand-dark text-sm md:text-[15px] mb-1">{card.title}</h5>
                  <p className="text-[12px] md:text-[13px] text-gray-500 font-light leading-relaxed">{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "WEG-Verwaltung",
      subtitle: "Für Wohnungseigentümergemeinschaften, die professionell geführt werden wollen.",
      items: [
        "Rechtssichere ETV-Durchführung",
        "Wirtschaftsplan & Jahresabrechnung",
        "Technische Instandhaltungsplanung",
        "Digitale Beschlusssammlung"
      ],
      icon: <Building2 />,
      cta: "WEG-Verwaltung"
    },
    {
      title: "SEV – Sondereigentum",
      subtitle: "Für Kapitalanleger, die ihre Eigentumswohnung als Anlage halten.",
      items: [
        "Mieterauswahl mit Renditeblick",
        "Index- & Staffelmietmanagement",
        "Betriebskostenoptimierung",
        "Laufendes Rendite-Reporting"
      ],
      icon: <UserCheck />,
      cta: "SEV – Sondereigentum"
    },
    {
      title: "Mietshausverwaltung",
      subtitle: "Für Eigentümer ganzer Mehrfamilienhäuser und kleine Portfolien.",
      items: [
        "Kaufmännische & technische Verantwortung",
        "Modernisierungsumlagen",
        "Objektübergreifendes Benchmarking",
        "Strategische Wertsteigerung"
      ],
      icon: <BarChartHorizontal />,
      cta: "Mietshausverwaltung"
    }
  ];

  return (
    <section id="services" className="py-20 md:py-32 bg-brand-dark text-white relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16 md:mb-24">
          <p className="text-brand-red font-bold uppercase tracking-widest text-[11px] md:text-[13px] mb-4 md:mb-6">Leistungen</p>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-6 md:mb-8 tracking-tight leading-tight">Drei Verwaltungsarten. <br /><span className="text-brand-red">Ein Qualitätsanspruch.</span></h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
            Ob WEG-Verwaltung, Sondereigentum oder Mietshaus – wir übernehmen technisch wie kaufmännisch Verantwortung und liefern Ihnen die Entscheidungsgrundlagen, die Sie als Eigentümer brauchen.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16 md:mb-20">
          {services.map((service, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="glass-dark p-8 md:p-12 rounded-[2rem] md:rounded-[2.5rem] hover:bg-white/5 transition-all group relative overflow-hidden flex flex-col"
            >
              <div className="absolute -inset-24 bg-brand-red/5 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              <div className="text-brand-red mb-8 md:mb-10 p-3 md:p-4 rounded-xl md:rounded-2xl bg-white/5 w-fit relative z-10">
                {React.cloneElement(service.icon as React.ReactElement, { size: 28, strokeWidth: 1.5 })}
              </div>

              <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 tracking-tight relative z-10">{service.title}</h3>
              <p className="text-gray-400 text-[13px] md:text-[14px] leading-relaxed mb-6 md:mb-8 font-light relative z-10">{service.subtitle}</p>
              
              <ul className="space-y-3 md:space-y-4 mb-8 md:mb-10 flex-grow relative z-10">
                {service.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300 text-[12px] md:text-[13px] font-medium">
                    <CheckCircle2 size={14} className="text-brand-red shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <a href="#request" className="text-brand-red font-bold text-[12px] md:text-[13px] uppercase tracking-widest flex items-center gap-2 group/btn relative z-10">
                {service.cta}
                <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>

        <div className="text-center px-4">
          <p className="text-gray-500 text-[14px] md:text-[15px] mb-6 md:mb-8">Nicht sicher, welche Verwaltungsform zu Ihrer Situation passt?</p>
          <a href="#request" className="inline-flex items-center gap-3 bg-white text-brand-dark px-8 md:px-10 py-4 md:py-5 rounded-full font-bold hover:bg-brand-red hover:text-white transition-all shadow-xl shadow-black/20 group text-[13px] md:text-base">
            Wir schauen gemeinsam drauf
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

const InvestmentApproach = () => {
  return (
    <section className="py-20 md:py-32 bg-white overflow-hidden relative">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-brand-red font-bold uppercase tracking-widest text-[11px] md:text-[13px] mb-4 md:mb-6">Unser Ansatz</p>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-6 md:mb-10 tracking-tight leading-tight">
              Verwaltung ist kein Selbstzweck. <br />
              <span className="text-brand-red">Sie ist ein Hebel für Ihre Rendite.</span>
            </h2>
            <div className="space-y-4 md:space-y-6 text-gray-500 text-base md:text-lg font-light leading-relaxed">
              <p>
                Eine Immobilie kann jahrelang gut aussehen – und trotzdem still und leise Rendite verlieren. Zu hohe Betriebskosten, nicht umgelegte Positionen, Mieten unter Marktniveau, fehlende Rücklagenstrategie.
              </p>
              <p>
                Wir sehen Ihre Immobilie wie ein Asset-Manager: mit Blick auf Cashflow, Bruttomietrendite, Nettorendite nach Kosten und Wertentwicklungspotenzial. Daraus entsteht Jahr für Jahr eine Entscheidungsgrundlage, die Ihnen zeigt: Wo stehen wir, wo können wir besser werden.
              </p>
            </div>
            
            <div className="grid grid-cols-3 gap-4 md:gap-8 mt-10 md:mt-16 pt-10 md:pt-16 border-t border-black/5">
              {[
                { icon: <BarChart3 className="text-brand-red" size={20} />, title: "Kennzahlen", desc: "Digital" },
                { icon: <Layers className="text-brand-red" size={20} />, title: "Pipeline", desc: "Aktiv" },
                { icon: <TrendingUp className="text-brand-red" size={20} />, title: "Doppelziel", desc: "ROI" }
              ].map((item, i) => (
                <div key={i}>
                  <div className="mb-3 md:mb-4">{item.icon}</div>
                  <h5 className="font-bold text-brand-dark text-[11px] md:text-[13px] mb-1 leading-tight">{item.title}</h5>
                  <p className="text-[9px] md:text-[11px] text-gray-400 font-medium uppercase tracking-widest">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="aspect-square rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl relative">
              <motion.img 
                src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1000" 
                alt="Moderne Wohnimmobilie" 
                className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0"
                referrerPolicy="no-referrer"
                whileHover={{ scale: 1.15, filter: "brightness(1.1)" }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />
              <div className="absolute inset-0 bg-brand-red/10 mix-blend-multiply group-hover:opacity-0 transition-opacity duration-1000"></div>
              
              {/* Shine effect overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-1000 bg-gradient-to-tr from-transparent via-white to-transparent -translate-x-full group-hover:translate-x-full transform transition-transform duration-1000 pointer-events-none" />
            </div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="absolute -bottom-6 -left-6 md:-bottom-10 md:-left-10 glass p-6 md:p-10 rounded-[1.5rem] md:rounded-[2.5rem] shadow-2xl z-20"
            >
              <p className="text-[10px] md:text-[13px] font-bold uppercase tracking-widest text-brand-red mb-1 md:mb-2">Fokus</p>
              <p className="text-xl md:text-2xl font-bold text-brand-dark tracking-tight">Rendite-Hebel</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const USPs = () => {
  const principles = [
    {
      icon: <Building2 className="text-brand-red" size={20} />,
      title: "Handeln statt Verwalten",
      desc: "Die meisten Verwalter reagieren auf Mängel. Wir agieren auf Chancen. Wir identifizieren Renditehebel, bevor Sie sie suchen."
    },
    {
      icon: <History className="text-brand-red" size={20} />,
      title: "Projektentwickler-DNA",
      desc: "Unsere Historie liegt in der Realisierung von Projekten. Wir wissen, wie ein Objekt konstruiert, optimiert und gewertet wird."
    },
    {
      icon: <Database className="text-brand-red" size={20} />,
      title: "Digitale Präzision",
      desc: "Keine Papierberge, keine Ausreden. Wir nutzen State-of-the-Art Software für Echtzeit-Transparenz und fehlerfreie Abrechnungen."
    },
    {
      icon: <BarChartHorizontal className="text-brand-red" size={20} />,
      title: "ROI im Fokus",
      desc: "Wir prüfen Ihre Betriebskosten-Benchmarking gegen den Markt und optimieren dort, wo es echtes Geld spart."
    },
    {
      icon: <UserCheck className="text-brand-red" size={20} />,
      title: "Transparenz-Garantie",
      desc: "Als Boutique-Verwaltung pflegen wir den direkten Draht. Keine Callcenter, sondern Experten als Ansprechpartner."
    }
  ];

  return (
    <section id="usps" className="py-20 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16 md:mb-24">
          <p className="text-brand-red font-bold uppercase tracking-widest text-[11px] md:text-[13px] mb-4 md:mb-6">Fünf Prinzipien</p>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-6 md:mb-8 tracking-tight leading-tight">Die AGERA <br /><span className="text-brand-red">Arbeitsweise.</span></h2>
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto font-light leading-relaxed">
            Warum wir anders arbeiten als klassische Hausverwaltungen.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {principles.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 md:p-10 rounded-[1.5rem] md:rounded-[2.5rem] bg-brand-light border border-black/5 hover:border-brand-red/20 transition-all group"
            >
              <div className="mb-6 p-4 rounded-xl md:rounded-2xl bg-white w-fit group-hover:scale-110 transition-transform">
                {p.icon}
              </div>
              <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4 tracking-tight">{p.title}</h3>
              <p className="text-gray-500 text-[13px] md:text-[14px] leading-relaxed font-light">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TargetGroups = () => {
  const groups = [
    {
      title: "Privater Kapitalanleger",
      desc: "Sie besitzen eine oder mehrere ETWs und wollen sich nicht mit Nebenkosten, Mieteranfragen oder Instandhaltung beschäftigen.",
      icon: <UserCheck />
    },
    {
      title: "Bestandshalter & Family Offices",
      desc: "Sie verwalten ein Portfolio von Mietshäusern und brauchen eine Hausverwaltung, die auf Augenhöhe reportet und proaktiv denkt.",
      icon: <Building2 />
    },
    {
      title: "WEG-Gemeinschaften",
      desc: "Sie suchen eine Verwaltung für Ihr Objekt, die transparent abrechnet, ETVs effizient führt und den Werterhalt sichert.",
      icon: <Users />
    },
    {
      title: "Projektentwickler & Aufteiler",
      desc: "Sie brauchen Begleitung von der Aufteilung bis zur Übergabe an die Käufern – inklusive professioneller Erstverwaltung.",
      icon: <Users />
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-brand-light overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <div className="text-center mb-16 md:mb-24">
          <p className="text-brand-red font-bold uppercase tracking-widest text-[11px] md:text-[13px] mb-4 md:mb-6">Zielgruppen</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6 md:mb-8 leading-tight">Für wen wir <span className="text-brand-red">optimal sind.</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-light leading-relaxed text-base md:text-lg">
            Hier entfalten wir unsere größte Wirkung.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {groups.map((group, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white p-8 md:p-10 rounded-[1.5rem] md:rounded-[2.5rem] border border-black/5 hover:border-brand-red transition-all group"
            >
              <div className="text-brand-red mb-6 md:mb-8 p-3 md:p-4 rounded-xl md:rounded-2xl bg-brand-light w-fit group-hover:scale-110 transition-transform">
                {React.cloneElement(group.icon as React.ReactElement, { size: 24, strokeWidth: 1.5 })}
              </div>
              <h4 className="text-base md:text-lg font-bold mb-3 md:mb-4 tracking-tight">{group.title}</h4>
              <p className="text-gray-500 text-[12px] md:text-[13px] leading-relaxed font-light">{group.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const DigitalInfrastructure = () => {
  return (
    <section className="py-20 md:py-32 bg-brand-dark text-white overflow-hidden relative">
      <div className="max-w-5xl mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <p className="text-brand-red font-bold uppercase tracking-widest text-[11px] md:text-[13px] mb-4 md:mb-6">Infrastruktur</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 md:mb-10 tracking-tight leading-tight">
              Wir nennen es nicht „Digitalisierung“. <br />
              <span className="text-brand-red">Wir nennen es Arbeitsweise.</span>
            </h2>
            <div className="space-y-4 md:space-y-6 text-gray-400 text-base md:text-lg font-light leading-relaxed">
              <p>
                Wir haben AGERA von Anfang an technologisch anders aufgesetzt. Unsere Verwaltung läuft auf einer zentralen Daten-Infrastruktur, in der Objekt-, Vertrags- und Finanzdaten zusammen­fließen.
              </p>
              <p>
                KI-Modelle unterstützen uns bei der Auswertung von Nebenkosten­abrechnungen und der Analyse von Optimierungspotenzialen. Das bedeutet für Sie: weniger Wartezeit, präzisere Reportings und eine Verwaltung, die bei 10 wie bei 100 Objekten gleich gut performt.
              </p>
            </div>
            
            <div className="mt-8 md:mt-12 space-y-4 md:space-y-6">
              {[
                { title: "Zentrale Objektakte", desc: "Jeder Vertrag, jede Rechnung – auffindbar in Sekunden." },
                { title: "Automatisierte Prüfroutinen", desc: "Dienstleisterrechnungen werden gegen Verträge geprüft." },
                { title: "Dashboards statt PDF-Wüsten", desc: "Sie bekommen die drei Zahlen, die wirklich zählen." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="mt-1 min-w-[20px]">
                    <CheckCircle2 size={18} className="text-brand-red" />
                  </div>
                  <div>
                    <h5 className="font-bold text-white text-sm md:text-[15px] mb-1">{item.title}</h5>
                    <p className="text-[12px] md:text-[14px] text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="glass-dark p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] border border-white/5 shadow-2xl relative z-10 overflow-hidden">
               {/* Animated Data Visualization */}
               <div className="space-y-6 md:space-y-8">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-brand-red mb-1">Optimierungs-Core</p>
                      <h4 className="text-xl md:text-2xl font-bold">Live Data Stream</h4>
                    </div>
                    <div className="flex gap-2">
                       {[1, 2, 3].map(i => <div key={i} className="w-1 h-3 bg-brand-red rounded-full animate-pulse" style={{ animationDelay: `${i * 0.2}s` }}></div>)}
                    </div>
                  </div>

                  <div className="h-40 md:h-48 flex items-end gap-1 md:gap-2 px-1 md:px-2">
                    {[60, 40, 80, 55, 90, 70, 85, 50, 75, 65].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${h}%` }}
                        transition={{ delay: i * 0.05, duration: 1 }}
                        className="flex-1 bg-gradient-to-t from-brand-red/40 to-brand-red rounded-t-sm md:rounded-t-lg relative group"
                      >
                         <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-3 md:gap-4">
                    <div className="p-3 md:p-4 rounded-xl md:rounded-2xl bg-white/5 border border-white/5">
                      <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">Status</p>
                      <p className="text-base md:text-xl font-bold text-green-400">99.9% Online</p>
                    </div>
                    <div className="p-3 md:p-4 rounded-xl md:rounded-2xl bg-white/5 border border-white/5">
                      <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">KI-Proc</p>
                      <p className="text-base md:text-xl font-bold text-white">Aktiv</p>
                    </div>
                  </div>
               </div>
            </div>
            {/* Background Glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-brand-red/10 blur-[120px] rounded-full -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

const AufteilerBetreuung = () => {
  const steps = [
    { num: "01", title: "Ankauf", desc: "Zahlen-Check & technische Due Diligence." },
    { num: "02", title: "Aufteilung", desc: "Strukturierung der WEG-Gründung." },
    { num: "03", title: "Abverkauf", desc: "Professionelle Erstverwaltung für Käufer." },
    { num: "04", title: "Laufende WEG", desc: "Langfristige Betreuung & Werterhalt." }
  ];

  return (
    <section className="py-20 md:py-32 bg-white overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 gap-6 md:gap-8">
          <div className="max-w-xl">
            <p className="text-brand-red font-bold uppercase tracking-widest text-[11px] md:text-[13px] mb-4 md:mb-6">Spezialisierung</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight">Aufteiler-Betreuung. <br /><span className="text-brand-red">Lifecycle Management.</span></h2>
          </div>
          <p className="text-gray-500 max-w-sm font-light text-base md:text-lg italic">
            "Vom ersten Grundbuch­auszug bis zum letzten Eigentümer – und danach."
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-4 relative">
          {/* Connector Line */}
          <div className="absolute top-1/2 left-0 w-full h-px bg-brand-red/10 hidden md:block -translate-y-1/2 z-0"></div>
          
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-brand-light p-8 md:p-10 rounded-[1.5rem] md:rounded-[2.5rem] relative z-10 hover:shadow-xl hover:shadow-black/5 transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center font-bold text-brand-red mb-6 md:mb-8 shadow-sm group-hover:bg-brand-red group-hover:text-white transition-colors">
                {step.num}
              </div>
              <h4 className="text-base md:text-lg font-bold mb-3 md:mb-4 tracking-tight">{step.title}</h4>
              <p className="text-gray-500 text-[12px] md:text-[13px] leading-relaxed font-light">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 md:mt-20 p-8 md:p-12 rounded-[2rem] md:rounded-[3.5rem] bg-brand-dark text-white flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 text-center md:text-left">
          <div className="max-w-lg">
            <h4 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4 tracking-tight">Sie planen eine Aufteilung?</h4>
            <p className="text-gray-400 font-light leading-relaxed text-sm md:text-base">Wir unterstützen ab der Ankaufsphase und schaffen ein verkaufsfähiges Produkt.</p>
          </div>
          <a href="#request" className="bg-brand-red text-white px-8 md:px-10 py-4 md:py-5 rounded-full font-bold text-[12px] md:text-[13px] uppercase tracking-widest hover:bg-white hover:text-brand-dark transition-all shadow-2xl shadow-brand-red/20 group w-full md:w-auto">
            Strategie-Call anfragen <ChevronRight size={16} className="inline ml-2 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

const References = () => {
  const refs = [
    { type: "Mietshausverwaltung", units: "24 Einheiten", loc: "Dresden-Neustadt", desc: "Vollständige kaufmännische & technische Verwaltung eines Gründerzeit-Objekts." },
    { type: "WEG-Verwaltung", units: "18 Einheiten", loc: "Dresden-Johannstadt", desc: "Erstverwaltung nach Aufteilung, strukturierter Abverkauf abgeschlossen." },
    { type: "SEV Portfolio", units: "Multiple Einheiten", loc: "Dresden & Umland", desc: "Konsolidiertes Reporting über mehrere Objekte für einen Einzelinvestor." },
    { type: "Groß-WEG", units: "62 Einheiten", loc: "Dresden-Striesen", desc: "Heterogene Struktur, digitale Beschlusssammlung & langfristige Instandhaltung." },
    { type: "Aufteilermaßnahme", units: "14 Einheiten", loc: "Dresden-Plauen", desc: "Begleitung von Ankauf bis Dritt-Verwaltung nach Vollverkauf." },
    { type: "Mietportfolio", units: "31 Einheiten", loc: "Dresden", desc: "Family-Office Mandat mit Fokus auf Werterhalt und Reporting-Tiefe." }
  ];

  return (
    <section id="references" className="py-20 md:py-32 bg-brand-light overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <div className="text-center mb-16 md:mb-24">
          <p className="text-brand-red font-bold uppercase tracking-widest text-[11px] md:text-[13px] mb-4 md:mb-6">Referenzen</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6 md:mb-8 leading-tight">Was wir <span className="text-brand-red">verwalten.</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-light leading-relaxed text-base md:text-lg">
            Ein Auszug aus unserem Portfolio. Aus Diskretionsgründen anonymisiert – Details teilen wir gerne im persönlichen Gespräch.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {refs.map((ref, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 md:p-10 rounded-[1.5rem] md:rounded-[2.5rem] border border-black/5 hover:border-brand-red/30 transition-all duration-500 group"
            >
              <div className="flex justify-between items-start mb-6 md:mb-8">
                <div className="text-brand-red">
                   <Building2 size={24} strokeWidth={1.5} />
                </div>
                <div className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-gray-400 bg-brand-light px-3 py-1 rounded-full">
                  {ref.units}
                </div>
              </div>
              <h4 className="text-base md:text-lg font-bold mb-1 tracking-tight group-hover:text-brand-red transition-colors">{ref.type}</h4>
              <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-3 md:mb-4">{ref.loc}</p>
              <p className="text-gray-500 text-[12px] md:text-[13px] leading-relaxed font-light">{ref.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    { q: "Sind Sie nicht zu neu am Markt?", a: "Wir sind als Gesellschaft jung, aber die Menschen dahinter verwalten Immobilien seit vielen Jahren. Wir haben AGERA neu aufgesetzt, um mit einer modernen Infrastruktur zu starten statt alte Systeme mitzuschleppen." },
    { q: "Was kostet die Verwaltung?", a: "Transparent und situationsabhängig. WEG-Verwaltung typischerweise zwischen 25 und 35 € pro Einheit, SEV und Mietshaus nach vereinbartem Leistungsumfang. Im Erstgespräch nennen wir konkrete Rahmen." },
    { q: "Wie läuft der Wechsel von meiner bisherigen Verwaltung?", a: "Wir übernehmen den Prozess komplett – von der Kündigung über die Datenübernahme bis zur ersten Abrechnung. In der Regel binnen 14 Tagen voll handlungsfähig." },
    { q: "Sind meine Daten sicher?", a: "Ja. Hosting in Deutschland, DSGVO-konform, KI-Modelle ohne Training auf Ihren Daten. Details gern im persönlichen Gespräch." }
  ];

  return (
    <section className="py-20 md:py-32 bg-white overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-brand-red font-bold uppercase tracking-widest text-[11px] md:text-[13px] mb-4 md:mb-6">FAQ</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Häufige <span className="text-brand-red">Fragen.</span></h2>
        </div>

        <div className="space-y-2 md:space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-black/5 last:border-0">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full py-6 md:py-8 flex justify-between items-center text-left hover:text-brand-red transition-colors group"
              >
                <span className="text-base md:text-lg font-bold tracking-tight pr-4">{faq.q}</span>
                <div className={`transition-transform duration-300 shrink-0 ${openIndex === i ? 'rotate-180' : ''}`}>
                  {openIndex === i ? <Minus size={18} className="md:w-5 md:h-5" /> : <Plus size={18} className="md:w-5 md:h-5" />}
                </div>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 md:pb-8 text-gray-500 font-light leading-relaxed text-sm md:text-lg">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
const Process = () => {
  const steps = [
    { title: "Erstgespräch", desc: "Digitaler 30-Minuten Check. Wir hören zu und klären, ob wir der passende Partner sind." },
    { title: "Objektanalyse", desc: "Kostenfreie Sichtung der Unterlagen & Identifikation der drei wichtigsten Rendite-Hebel." },
    { title: "Angebot & Vertrag", desc: "Klare Leistungen, klare Konditionen. Ohne versteckte Pauschalen oder Kleingedrucktes." },
    { title: "Übergabe & Start", desc: "Digitalisierung der Objektakte & volle Handlungsfähigkeit innerhalb von 14 Tagen." }
  ];

  return (
    <section id="process" className="py-20 md:py-32 bg-[#f5f5f7] relative">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <div className="text-center mb-16 md:mb-24">
          <p className="text-brand-red font-bold uppercase tracking-widest text-[11px] md:text-[13px] mb-4 md:mb-6">So arbeiten wir</p>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight leading-tight">Wie eine Zusammenarbeit <br /><span className="text-brand-red">mit uns startet.</span></h2>
          <p className="text-lg md:text-xl text-gray-500 mt-6 md:mt-8 font-light max-w-2xl mx-auto leading-relaxed">
            Unkompliziert, unverbindlich, in maximal zwei Wochen handlungsfähig.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-16 md:mb-24">
          {steps.map((step, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 md:p-10 rounded-[1.5rem] md:rounded-[2.5rem] hover:shadow-2xl hover:shadow-black/5 transition-all group flex flex-col h-full"
            >
              <p className="font-bold text-[11px] md:text-[13px] text-brand-red mb-6 md:mb-8">Schritt 0{idx + 1}</p>
              <h4 className="text-lg md:text-xl font-bold mb-4 md:mb-6 tracking-tight group-hover:text-brand-red transition-colors">{step.title}</h4>
              <p className="text-gray-500 text-[13px] md:text-[14px] leading-relaxed font-light">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Premium Methodology Visualization */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="glass p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 shadow-xl shadow-black/5"
        >
          <div className="max-w-md text-center md:text-left">
            <h3 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4 tracking-tight">Kontinuierliche Wertschöpfung</h3>
            <p className="text-gray-500 text-[14px] md:text-[15px] font-light leading-relaxed">
              Unser Prozess ist kein linearer Ablauf, sondern ein geschlossener Optimierungszyklus. Jedes Datum verfeinert die Strategie für den nächsten Schritt.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            {[
              { icon: <Database size={20} />, label: "Analyse" },
              { icon: <Layers size={20} />, label: "Design" },
              { icon: <Activity size={20} />, label: "Aktion" },
              { icon: <TrendingUp size={20} />, label: "Erfolg" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="w-24 h-24 md:w-28 md:h-28 rounded-[1.5rem] md:rounded-[2rem] bg-white shadow-sm flex flex-col items-center justify-center gap-2 md:gap-3 transition-all cursor-default group"
              >
                <div className="text-brand-red group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-gray-500">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      name: "M. K.",
      role: "Kapitalanleger · 6 ETWs",
      content: "Ich habe vorher drei Verwaltungen durchprobiert. Bei AGERA habe ich das erste Mal das Gefühl, dass jemand meine Immobilie wirklich als Kapitalanlage behandelt – nicht als Akte.",
      rating: 5
    },
    {
      name: "S. H.",
      role: "Projektentwickler",
      content: "AGERA war bei uns von der Teilungserklärung bis zur Abnahme dabei. Die Käufer wussten von Anfang an, worauf sie sich einlassen. Das hat den Abverkauf beruhigt.",
      rating: 5
    },
    {
      name: "Dr. T. W.",
      role: "Beiratsvorsitzender",
      content: "Unsere Eigentümer­versammlung hat früher fünf Stunden gedauert. Jetzt sind es zweieinhalb – und wir kommen zu Entscheidungen. Das ist eine andere Qualität.",
      rating: 5
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16 md:mb-24">
          <p className="text-brand-red font-bold uppercase tracking-widest text-[11px] md:text-[13px] mb-4 md:mb-6">Kundenstimmen</p>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight leading-tight">Eigentümer <br /><span className="text-brand-red">über AGERA.</span></h2>
          <p className="text-lg md:text-xl text-gray-400 mt-6 md:mt-8 font-light max-w-2xl mx-auto leading-relaxed">
            Drei Zitate aus laufenden Mandaten. Anonymisiert, mit voller Zustimmung.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#f5f5f7] p-8 md:p-10 rounded-[1.5rem] md:rounded-[2.5rem] hover:bg-white hover:shadow-2xl hover:shadow-black/5 transition-all duration-500 group relative"
            >
              <div className="absolute top-8 right-8 md:right-10 text-brand-red/10 group-hover:text-brand-red/20 transition-colors">
                <Quote size={40} className="md:w-12 md:h-12" />
              </div>
              
              <div className="flex gap-1 mb-4 md:mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={12} className="md:w-3.5 md:h-3.5 fill-brand-red text-brand-red" />
                ))}
              </div>

              <p className="text-gray-600 text-sm md:text-[15px] leading-relaxed font-light mb-6 md:mb-8 italic">
                "{t.content}"
              </p>

              <div>
                <h4 className="font-bold text-brand-dark tracking-tight text-sm md:text-base">{t.name}</h4>
                <p className="text-brand-red text-[11px] md:text-[12px] font-bold uppercase tracking-widest">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Decorative background element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[800px] h-[600px] md:h-[800px] bg-brand-red/5 blur-[80px] md:blur-[120px] rounded-full -z-10"></div>
    </section>
  );
};

const ContactSection = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Anfrage empfangen. Wir melden uns zeitnah für die Objektanalyse.');
  };

  return (
    <section id="request" className="py-20 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-12 lg:gap-20 relative z-10">
        <div>
          <p className="text-brand-red font-bold uppercase tracking-widest text-[11px] md:text-[13px] mb-4 md:mb-6">Kontakt</p>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-6 md:mb-10 tracking-tight leading-tight">Sprechen wir über <br /><span className="text-brand-red">Ihr Objekt.</span></h2>
          <p className="text-lg md:text-xl text-gray-500 mb-8 md:mb-10 leading-relaxed font-light">
            30 Minuten, unverbindlich, wir unterschreiben keine NDA – aber Sie bekommen von uns auch keinen Verkaufspitch. Nur eine ehrliche Einschätzung.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 md:gap-8 mb-12 md:mb-16">
            {[
              { icon: <Mail size={20} />, text: "e.eckert@agera-hv.de" },
              { icon: <Phone size={20} />, text: "+49 (0) 351 2108 4090" },
              { icon: <MapPin size={20} />, text: "Dresden, Deutschland" }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 md:gap-6 group cursor-pointer">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-[#f5f5f7] flex items-center justify-center group-hover:bg-brand-red group-hover:text-white transition-all duration-300 shrink-0">
                  {item.icon}
                </div>
                <span className="font-bold text-[12px] md:text-[13px] tracking-tight truncate">{item.text}</span>
              </div>
            ))}
          </div>

          <div className="p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] bg-brand-light border border-black/5">
             <h5 className="font-bold text-brand-dark mb-1 md:mb-2 text-sm md:text-base">Schneller per Telefon?</h5>
             <p className="text-[12px] md:text-[13px] text-gray-500 font-medium">Erik Eckert, Geschäftsführung</p>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="bg-brand-dark p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-6 md:p-8 text-[9px] text-white/10 font-bold uppercase tracking-widest">Sicherer Kanal</div>
          <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
            <div className="space-y-2">
              <label className="text-[11px] md:text-[12px] font-bold uppercase tracking-widest text-gray-500">Name</label>
              <input 
                type="text" 
                required 
                className="w-full bg-white/5 rounded-xl md:rounded-2xl px-5 md:px-6 py-3.5 md:py-4 text-white text-sm focus:bg-white/10 border border-white/5 focus:border-white/20 outline-none transition-all font-light"
                placeholder="Vollständiger Name"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] md:text-[12px] font-bold uppercase tracking-widest text-gray-500">E-Mail</label>
              <input 
                type="email" 
                required 
                className="w-full bg-white/5 rounded-xl md:rounded-2xl px-5 md:px-6 py-3.5 md:py-4 text-white text-sm focus:bg-white/10 border border-white/5 focus:border-white/20 outline-none transition-all font-light"
                placeholder="ihre@email.de"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[11px] md:text-[12px] font-bold uppercase tracking-widest text-gray-500">Objekt / Situation</label>
              <textarea 
                rows={3}
                required
                className="w-full bg-white/5 rounded-xl md:rounded-2xl px-5 md:px-6 py-3.5 md:py-4 text-white text-sm focus:bg-white/10 border border-white/5 focus:border-white/20 outline-none transition-all font-light resize-none"
                placeholder="z.B. WEG mit 12 Einheiten in Dresden-Neustadt"
              ></textarea>
            </div>

            <div className="flex items-start gap-3">
               <input type="checkbox" required className="mt-1 accent-brand-red cursor-pointer shrink-0" />
               <p className="text-[10px] md:text-[11px] text-gray-500 leading-relaxed font-medium">Ich stimme der Verarbeitung meiner Daten gemäß der Datenschutzerklärung zu.</p>
            </div>

            <button type="submit" className="w-full bg-brand-red text-white py-4 md:py-5 rounded-full font-bold text-[12px] md:text-[13px] uppercase tracking-widest hover:bg-white hover:text-brand-dark transition-all shadow-xl shadow-brand-red/20">
              Erstgespräch anfragen
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 md:px-6 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 md:gap-16 mb-16 md:mb-24">
          <div className="md:col-span-2">
            <a href="/" className="inline-block mb-6 md:mb-8">
              <Logo variant="light" className="scale-90 origin-left" />
            </a>
            <p className="text-gray-500 max-w-sm text-sm md:text-[15px] leading-relaxed font-light">
              Die Verwaltung für Immobilien, die arbeiten sollen. Fokus auf Rendite, Werterhalt und technologische Exzellenz.
            </p>
          </div>
          <div className="grid grid-cols-2 md:col-span-2 gap-8">
            <div>
              <h5 className="font-bold uppercase tracking-widest text-[11px] md:text-[13px] text-brand-red mb-6 md:mb-8">Index</h5>
              <ul className="space-y-3 md:space-y-4 text-[12px] md:text-[13px] font-medium text-gray-500">
                <li><a href="#services" className="hover:text-white transition-colors">Leistungen</a></li>
                <li><a href="#usps" className="hover:text-white transition-colors">Vorteile</a></li>
                <li><a href="#process" className="hover:text-white transition-colors">Prozess</a></li>
                <li><a href="#request" className="hover:text-white transition-colors">Kontakt</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold uppercase tracking-widest text-[11px] md:text-[13px] text-brand-red mb-6 md:mb-8">Rechtliches</h5>
              <ul className="space-y-3 md:space-y-4 text-[12px] md:text-[13px] font-medium text-gray-500">
                <li><a href="#" className="hover:text-white transition-colors">Datenschutz</a></li>
                <li><a href="#" className="hover:text-white transition-colors">AGB</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Impressum</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="pt-8 md:pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8 text-gray-600 text-[11px] md:text-[12px] font-medium uppercase tracking-widest text-center md:text-left">
          <p>© {new Date().getFullYear()} AGERA Hausverwaltung // Alle Rechte vorbehalten</p>
          <div className="flex gap-6 md:gap-8">
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">Eigentümer-Portal</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-[60] bg-brand-red text-white p-4 rounded-full shadow-2xl hover:bg-brand-dark transition-colors group"
          aria-label="Nach oben scrollen"
        >
          <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-red selection:text-white">
      <Navbar />
      <ScrollToTop />
      <main>
        <Hero />
        <USPs />
        <Services />
        <InvestmentApproach />
        <TargetGroups />
        <DigitalInfrastructure />
        <AufteilerBetreuung />
        <WhyAgera />
        <References />
        <Testimonials />
        <Process />
        <FAQ />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
