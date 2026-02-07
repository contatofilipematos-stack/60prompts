import React, { useState, useEffect, useRef } from 'react';
import { 
  CheckCircle2, 
  ArrowRight, 
  Clock, 
  ChevronDown, 
  Star, 
  Lock, 
  Instagram, 
  Camera, 
  Layers, 
  Sparkles, 
  Zap, 
  Target,
  Quote, 
  ShieldCheck, 
  CreditCard, 
  TrendingUp,
  Award
} from 'lucide-react';

// --- Components ---

const TopBanner: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({ minutes: 11, seconds: 31 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { minutes: prev.minutes - 1, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-yellow-custom text-black text-[10px] md:text-xs font-black py-2.5 px-4 flex justify-center items-center gap-3 tracking-[0.15em] uppercase border-b border-white/20 relative z-[60] shadow-[0_4px_20px_rgba(212,175,55,0.3)]">
      <Clock size={14} strokeWidth={3} />
      <span>OFERTA ESPECIAL EXPIRA EM: <span className="tabular-nums">{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}</span></span>
    </div>
  );
};

const Header: React.FC = () => {
  return (
    <nav className="bg-black/95 sticky top-0 z-50 border-b border-yellow-custom/20 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-yellow-custom rounded-lg flex items-center justify-center premium-shadow">
            <Layers className="text-black" size={22} strokeWidth={2.5} />
          </div>
          <span className="italic-black text-2xl tracking-tighter uppercase leading-none text-white">
            PROMPT<span className="text-yellow-custom">SECRET</span>
          </span>
        </div>
        
        <div className="hidden lg:flex items-center gap-10 text-[11px] font-black tracking-[0.2em] text-yellow-custom/50">
          <a href="#resultados" className="hover:text-yellow-custom transition-all uppercase">Resultados</a>
          <a href="#beneficios" className="hover:text-yellow-custom transition-all uppercase">Benefícios</a>
          <a href="#depoimentos" className="hover:text-yellow-custom transition-all uppercase">Depoimentos</a>
          <a href="#faq" className="hover:text-yellow-custom transition-all uppercase">FAQ</a>
        </div>

        <button 
          onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
          className="hidden sm:block border-2 border-yellow-custom text-yellow-custom text-[11px] font-black py-2.5 px-6 rounded-lg hover:bg-yellow-custom hover:text-black transition-all tracking-[0.15em] uppercase hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(212,175,55,0.3)]"
        >
          ACESSO PREMIUM
        </button>
      </div>
    </nav>
  );
};

const StickyCTA: React.FC<{ show: boolean }> = ({ show }) => {
  return (
    <div className={`fixed bottom-0 left-0 right-0 z-[100] p-4 transition-all duration-500 transform ${show ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
      <div className="max-w-4xl mx-auto gold-glass rounded-2xl p-3 md:p-4 flex items-center justify-between gap-4 premium-shadow border-yellow-custom/40 cta-float">
        <div className="hidden sm:flex items-center gap-4">
          <div className="w-10 h-10 bg-yellow-custom rounded-lg flex items-center justify-center pulse-animation">
            <Zap size={20} fill="black" className="text-black" />
          </div>
          <div>
             <p className="text-white text-[10px] font-black uppercase tracking-[0.2em] leading-none mb-1">PROMPT SECRET</p>
             <p className="text-yellow-custom text-[8px] font-black uppercase tracking-[0.3em] leading-none">VAGAS LIMITADAS</p>
          </div>
        </div>
        
        <button 
          onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
          className="flex-grow sm:flex-grow-0 bg-yellow-custom text-black italic-black text-sm md:text-base py-3 md:py-4 px-8 md:px-12 rounded-xl hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-3 uppercase tracking-tight shadow-[0_0_30px_rgba(212,175,55,0.5)]"
        >
          GARANTIR MEU ACESSO
          <ArrowRight size={18} strokeWidth={3} />
        </button>
      </div>
    </div>
  );
};

const Hero: React.FC<{ heroRef: React.RefObject<HTMLDivElement | null> }> = ({ heroRef }) => {
  return (
    <section ref={heroRef} className="relative pt-16 pb-24 px-6 overflow-hidden hero-gradient">
      <div className="max-w-6xl mx-auto text-center relative">
        <div className="inline-flex items-center gap-2.5 bg-yellow-custom/15 border border-yellow-custom/40 text-yellow-custom text-[11px] font-black py-1.5 px-5 rounded-full mb-10 uppercase tracking-[0.25em] premium-shadow backdrop-blur-md">
          <Sparkles size={14} fill="currentColor" />
          Publicações de Ensaio
        </div>

        <h1 className="text-5xl md:text-8xl italic-black mb-6 leading-[0.85] tracking-tighter uppercase">
          <span className="block text-white">DESTRAVE AGORA</span>
          <span className="block text-yellow-custom drop-shadow-[0_0_20px_rgba(212,175,55,0.4)]">+ DE 60 PROMPTS</span>
        </h1>
        
        <p className="text-yellow-custom/40 text-sm md:text-2xl font-bold mb-16 uppercase tracking-[0.3em] max-w-3xl mx-auto leading-relaxed">
          O SEGREDO DOS INFLUENCIADORES <br className="hidden md:block" /> PARA UM FEED DE ELITE
        </p>

        <div className="relative max-w-5xl mx-auto mb-20 px-4 group">
          {/* Main Product Image Container with Professional Lighting */}
          <div className="relative z-10 flex flex-col items-center justify-center perspective-1000">
             
             {/* Back-glow / Lighting Effect */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-yellow-custom/20 blur-[100px] rounded-full opacity-50 group-hover:opacity-80 transition-opacity duration-1000"></div>
             
             <div className="w-full max-w-4xl relative z-20 px-4 transition-all duration-700 hover:rotate-y-2 hover:scale-[1.02]">
               <div className="relative">
                  <img 
                    src="https://iili.io/fbmMdkF.png" 
                    className="w-full h-auto object-contain drop-shadow-[0_40px_80px_rgba(212,175,55,0.4)] transition-transform duration-1000 relative z-20" 
                    alt="Prompt Secret Main Visual" 
                  />
               </div>
               
               <div className="mt-16 flex flex-col items-center">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-yellow-custom rounded-full flex items-center justify-center shadow-[0_0_60px_rgba(212,175,55,0.8)] pulse-animation mb-6 border-4 border-black/20">
                    <Zap size={32} fill="black" className="text-black ml-0.5 md:scale-125" />
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-[10px] md:text-xs italic-black uppercase tracking-[0.6em] text-yellow-custom">QUALIDADE DE ELITE ABSOLUTA</span>
                    <div className="h-1 w-24 bg-gradient-to-r from-transparent via-yellow-custom to-transparent opacity-50"></div>
                  </div>
               </div>
             </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-5 mb-14">
          {["Inteligência Artificial", "Alta Performance", "Fidelidade Real", "Poses Masculinas/Femininas"].map((tag, i) => (
            <span key={i} className="gold-glass text-yellow-custom text-[10px] py-2.5 px-6 rounded-lg uppercase font-black tracking-[0.3em] shadow-lg border-yellow-custom/20 hover:border-yellow-custom/60 transition-colors">
              {tag}
            </span>
          ))}
        </div>

        <div className="max-w-2xl mx-auto">
          <button 
            onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
            className="group w-full bg-yellow-custom text-black italic-black text-xl md:text-4xl py-6 md:py-10 px-12 rounded-3xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-6 uppercase tracking-tighter shadow-[0_20px_60px_-10px_rgba(212,175,55,0.6)] cta-float"
          >
            GARANTIR MEU ACESSO AGORA
            <ArrowRight size={40} strokeWidth={3} className="group-hover:translate-x-3 transition-transform" />
          </button>

          <p className="mt-8 flex items-center justify-center gap-3 text-xs text-yellow-custom/40 font-black uppercase tracking-[0.4em]">
            <Lock size={14} strokeWidth={2.5} className="text-yellow-custom" />
            Pagamento 100% Criptografado
          </p>
        </div>
      </div>
    </section>
  );
};

const Results: React.FC = () => {
  const samples = [
    { img: "https://iili.io/fbplrmb.png" },
    { img: "https://iili.io/fbpXCKv.png" },
    { img: "https://iili.io/fbpkPjV.png" },
    { img: "https://iili.io/fbprkGV.png" },
  ];

  return (
    <section id="resultados" className="py-28 px-6 bg-gradient-to-b from-transparent to-yellow-deep relative">
      <div className="max-w-6xl mx-auto text-center mb-20">
        <h2 className="text-4xl md:text-7xl italic-black mb-4 tracking-tighter uppercase leading-none text-white">RESULTADOS <span className="text-yellow-custom">REAIS</span></h2>
        <div className="h-2 w-32 bg-yellow-custom mx-auto mb-8"></div>
        <p className="text-yellow-custom font-black text-xs md:text-sm tracking-[0.5em] uppercase opacity-90">Imagens geradas 100% com nossos prompts secretos.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto items-start">
        {samples.map((item, idx) => (
          <div key={idx} className="relative group overflow-hidden rounded-[2.5rem] premium-shadow border border-yellow-custom/20 card-shine bg-zinc-900/40 transition-transform duration-500 hover:-translate-y-2">
            <img 
              src={item.img} 
              className="w-full h-auto block group-hover:scale-110 transition-all duration-1000" 
              alt={`Resultado Elite ${idx + 1}`} 
              loading="lazy"
              style={{ objectFit: 'contain' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-yellow-deep/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

const EliteFeatures: React.FC = () => {
  const features = [
    { title: "AUTORIDADE INSTANTÂNEA", desc: "Poses que comunicam sucesso e confidence absoluta no seu mercado." },
    { title: "QUALIDADE CINEMATOGRÁFICA", desc: "Refinamento de luz e sombra dignos das maiores produções de Hollywood." },
    { title: "ALGORITMO DOMADO", desc: "Aumente seu engajamento com fotos que retêm a atenção por muito mais tempo." },
    { title: "ECONOMIA DE TEMPO", desc: "Crie em segundos o que levaria horas em um estúdio real com fotógrafos caros." }
  ];

  return (
    <section id="beneficios" className="py-32 px-6 full-gold-gradient">
      <div className="max-w-6xl mx-auto text-center">
        <div className="mb-24 space-y-8 flex flex-col items-center">
          <h2 className="text-5xl md:text-8xl italic-black tracking-tighter uppercase leading-[0.85]">
            <span className="text-yellow-custom">A ELITE</span> <br /> <span className="text-white">DAS IMAGENS</span> <br /> <span className="text-yellow-custom">DIGITAIS</span>
          </h2>
          <div className="h-1.5 w-40 bg-yellow-custom"></div>
          <p className="text-yellow-custom/60 font-bold text-sm md:text-xl uppercase tracking-[0.3em] max-w-2xl leading-relaxed">
            Desenvolvido exclusivamente para quem não aceita ser apenas "mais um" na multidão e busca o topo absoluto da imagem digital.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 text-left">
          {features.map((f, i) => (
            <div key={i} className="group bg-yellow-deep/60 p-12 rounded-[3rem] border border-yellow-custom/20 flex flex-col gap-8 hover:border-yellow-custom/60 transition-all hover:bg-yellow-deep/80 premium-shadow card-shine">
              <div className="flex-shrink-0 w-20 h-20 rounded-2xl bg-yellow-custom/10 flex items-center justify-center group-hover:bg-yellow-custom group-hover:scale-110 transition-all duration-500 shadow-[inset_0_0_20px_rgba(212,175,55,0.2)]">
                <Target className="text-yellow-custom group-hover:text-black" size={44} strokeWidth={2.5} />
              </div>
              <div>
                <h4 className="text-2xl italic-black mb-4 uppercase tracking-tight text-white group-hover:text-yellow-custom transition-colors">{f.title}</h4>
                <p className="text-base font-medium text-yellow-custom/50 uppercase tracking-widest leading-loose">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface Testimonial {
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

const Testimonials: React.FC = () => {
  const data: Testimonial[] = [
    {
      name: "Mariana Costa",
      role: "Influencer Fashion",
      content: "Eu gastava fortunas com fotógrafos toda semana. Agora, com os prompts certos, eu mesma crio meus ensaios em minutos. A qualidade é simplesmente indescritível!",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&auto=format&fit=crop"
    },
    {
      name: "Ricardo Silva",
      role: "CEO Tech",
      content: "Minha imagem no LinkedIn mudou completamente. As pessoas começaram a me tratar com muito mais respeito depois que atualizei minhas fotos profissionais.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&h=150&auto=format&fit=crop"
    },
    {
      name: "Juliana Mendes",
      role: "Consultora de Luxo",
      content: "Os prompts de poses são o verdadeiro diferencial. Não é só a iluminação, mas como ela orienta o posicionamento corporal. Sensacional!",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&h=150&auto=format&fit=crop"
    }
  ];

  return (
    <section id="depoimentos" className="py-32 px-6 bg-gradient-to-b from-yellow-deep to-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-28">
          <span className="text-yellow-custom text-[12px] font-black uppercase tracking-[0.7em] block mb-4">SOCIAL PROOF</span>
          <h2 className="text-4xl md:text-7xl italic-black tracking-tighter uppercase leading-none text-white">QUEM TESTOU <br /><span className="text-yellow-custom">ESTÁ NO TOPO</span></h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {data.map((item, idx) => (
            <div key={idx} className="group bg-gradient-to-br from-yellow-deep/40 to-black border border-yellow-custom/10 p-12 rounded-[3.5rem] relative premium-shadow flex flex-col hover:border-yellow-custom transition-all duration-700 hover:-translate-y-4 card-shine">
              <Quote className="absolute top-10 right-10 text-yellow-custom/5 group-hover:text-yellow-custom/20 transition-all" size={64} />
              
              <div className="flex gap-1.5 mb-10">
                {[...Array(item.rating)].map((_, i) => (
                  <div key={i} className="group-hover:animate-bounce" style={{ animationDelay: `${i * 100}ms` }}>
                    <Star size={20} fill="#D4AF37" className="text-yellow-custom transition-transform duration-500 group-hover:scale-125" />
                  </div>
                ))}
              </div>
              
              <p className="text-yellow-custom/80 text-xl leading-relaxed mb-12 italic font-medium flex-grow relative z-10">"{item.content}"</p>
              
              <div className="flex items-center gap-6 mt-auto pt-10 border-t border-yellow-custom/10">
                <div className="w-16 h-16 rounded-2xl bg-yellow-deep overflow-hidden ring-2 ring-yellow-custom/30 group-hover:ring-yellow-custom/80 transition-all duration-700 shadow-2xl">
                   <img src={item.avatar} className="w-full h-full object-cover" alt={item.name} />
                </div>
                <div>
                  <h4 className="italic-black text-xl uppercase tracking-tight text-white group-hover:text-yellow-custom transition-colors">{item.name}</h4>
                  <p className="text-yellow-custom text-[11px] font-black uppercase tracking-[0.4em] opacity-80">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-36 px-6 relative overflow-hidden bg-black">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-yellow-custom/10 blur-[180px] rounded-full"></div>
        <div className="absolute top-1/3 right-1/4 translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-custom/15 blur-[200px] rounded-full"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-28">
          <div className="inline-flex items-center gap-3 bg-yellow-custom/10 border border-yellow-custom/30 rounded-full px-6 py-2 mb-8 backdrop-blur-md">
            <TrendingUp size={16} className="text-yellow-custom" />
            <span className="text-yellow-custom text-[10px] font-black uppercase tracking-[0.4em]">VALORIZAÇÃO DE MARCA PESSOAL</span>
          </div>
          <h2 className="text-5xl md:text-9xl italic-black mb-8 tracking-tighter uppercase leading-none text-white">
            ACESSO <span className="text-yellow-custom">VITALÍCIO</span>
          </h2>
          <p className="text-yellow-custom/40 text-xs md:text-lg font-black uppercase tracking-[0.7em] max-w-2xl mx-auto leading-relaxed">
            Escolha seu nível de autoridade digital hoje.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center max-w-5xl mx-auto">
          
          {/* Pack Essencial - Sleeek Secondary */}
          <div className="group relative bg-yellow-deep/20 border border-yellow-custom/10 rounded-[4rem] p-14 flex flex-col transition-all duration-700 hover:border-yellow-custom/40 premium-shadow card-shine overflow-hidden hover:scale-[1.01] hover:-translate-y-2">
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-custom/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            
            <div className="relative z-10">
              <div className="mb-14">
                <div className="w-14 h-14 bg-yellow-custom/10 rounded-2xl flex items-center justify-center mb-8 border border-yellow-custom/20">
                  <Camera size={28} className="text-yellow-custom/40" />
                </div>
                <span className="text-yellow-custom/30 text-[11px] font-black uppercase tracking-[0.5em] block mb-4 italic">ENTRY LEVEL</span>
                <h3 className="text-4xl italic-black uppercase tracking-tighter text-white">ESSENCIAL</h3>
              </div>
              
              <ul className="space-y-8 mb-20">
                {["60 PROMPTS SECRETOS", "GUIA DE EXECUÇÃO RÁPIDA", "SUPORTE VIA E-MAIL", "ACESSO VITALÍCIO"].map((item, i) => (
                  <li key={i} className="flex items-center gap-6 text-xs font-black text-yellow-custom/40 uppercase tracking-[0.25em]">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-yellow-custom/5 flex items-center justify-center border border-yellow-custom/20 group-hover:border-yellow-custom/50 transition-colors">
                      <CheckCircle2 size={14} className="text-yellow-custom/20 group-hover:text-yellow-custom/60 transition-colors" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                <div className="text-yellow-custom/20 line-through text-lg font-black mb-4 tracking-widest italic uppercase">DE R$ 67,00</div>
                <div className="flex items-baseline gap-4 mb-14">
                  <span className="text-yellow-custom/30 text-3xl font-black italic">R$</span>
                  <span className="text-8xl font-black italic tracking-tighter text-white">7,90</span>
                </div>
                <button className="w-full bg-yellow-custom/10 hover:bg-yellow-custom/20 text-yellow-custom italic-black py-9 rounded-[2.5rem] transition-all uppercase text-base tracking-[0.4em] border border-yellow-custom/20 hover:border-yellow-custom/60 hover:scale-[1.02] active:scale-95 shadow-2xl">
                  ADQUIRIR AGORA
                </button>
              </div>
            </div>
          </div>

          {/* Combo Master - ULTRA PREMIUM */}
          <div className="relative group perspective-1000">
            {/* Animated Glow Backlight */}
            <div className="absolute -inset-1 bg-gradient-to-r from-yellow-custom via-yellow-light to-yellow-custom rounded-[4.5rem] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-1000"></div>
            
            {/* Main Card */}
            <div className="relative bg-black border border-yellow-custom/30 rounded-[4rem] p-16 flex flex-col shadow-[0_40px_100px_-20px_rgba(212,175,55,0.3)] transition-all duration-700 hover:scale-[1.03] hover:-translate-y-4 overflow-hidden card-shine z-10">
              
              {/* Border Beam Animation */}
              <div className="border-beam"></div>

              {/* Internal Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-custom/10 via-transparent to-black pointer-events-none opacity-40"></div>
              
              {/* Floating Badge */}
              <div className="absolute top-10 right-10 flex flex-col items-end">
                <div className="bg-yellow-custom text-black text-[11px] font-black px-8 py-2.5 rounded-full uppercase italic tracking-[0.25em] shadow-[0_10px_30px_rgba(212,175,55,0.6)] mb-3 flex items-center gap-2">
                  <Award size={14} fill="currentColor" />
                  MAIS ESCOLHIDO
                </div>
                <span className="text-yellow-custom/60 text-[9px] font-black uppercase tracking-[0.4em]">DESCONTO DE 94% HOJE</span>
              </div>

              <div className="relative z-10">
                <div className="mb-14">
                  <div className="w-16 h-16 bg-yellow-custom rounded-2xl flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(212,175,55,0.4)] relative">
                    <Zap size={32} fill="black" className="text-black relative z-10" />
                    <div className="absolute inset-0 bg-white blur-xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                  </div>
                  <span className="text-white/60 text-[12px] font-black uppercase tracking-[0.6em] block mb-4 italic">ELITE ACCESS</span>
                  <h3 className="text-5xl italic-black uppercase tracking-tighter text-yellow-custom leading-none drop-shadow-md">COMBO MASTER</h3>
                </div>
                
                <ul className="space-y-8 mb-20">
                  {[
                    "TUDO DO PACK ESSENCIAL",
                    "+ 15 POSES LUXUOSAS",
                    "+ 30 PROMPTS MASCULINOS",
                    "REILUMINAÇÃO PROFISSIONAL",
                    "MASTERCLASS DE ESTILO IA",
                    "UPDATES MENSAIS VITALÍCIOS"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-6 text-[13px] font-black text-white/90 uppercase tracking-[0.2em] group/li">
                      <div className="flex-shrink-0 w-7 h-7 rounded-full bg-yellow-custom flex items-center justify-center shadow-lg group-hover/li:scale-125 group-hover/li:rotate-[360deg] transition-all duration-500">
                        <CheckCircle2 size={16} className="text-black" strokeWidth={3} />
                      </div>
                      <span className="group-hover/li:text-yellow-light transition-colors duration-300">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto border-t border-white/10 pt-14">
                  <div className="text-white/30 line-through text-2xl font-black mb-4 tracking-widest italic uppercase">DE R$ 247,00</div>
                  <div className="flex items-baseline gap-4 mb-16">
                    <span className="text-yellow-custom text-4xl font-black italic">R$</span>
                    <span className="text-9xl font-black italic tracking-tighter text-yellow-custom drop-shadow-[0_10px_40px_rgba(212,175,55,0.5)]">14,90</span>
                  </div>
                  
                  <button className="group/btn w-full relative bg-yellow-custom hover:brightness-110 active:scale-[0.98] text-black italic-black py-10 rounded-[3rem] transition-all uppercase text-xl tracking-[0.4em] shadow-[0_30px_60px_-15px_rgba(212,175,55,0.7)] cta-float overflow-hidden">
                    <div className="absolute inset-0 bg-white/40 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-1000 skew-x-12"></div>
                    <span className="relative z-10 flex items-center justify-center gap-4 text-center">
                      QUERO O ACESSO COMPLETO
                      <ArrowRight size={24} strokeWidth={3} className="group-hover/btn:translate-x-2 transition-transform" />
                    </span>
                  </button>

                  <div className="flex flex-col items-center gap-6 mt-12">
                    <div className="flex items-center gap-3 py-3 px-6 bg-white/5 border border-yellow-custom/20 rounded-2xl hover:border-yellow-custom/50 transition-colors">
                      <Lock size={16} className="text-yellow-custom" />
                      <span className="text-[10px] text-yellow-custom/70 font-black uppercase tracking-[0.3em]">CHECKOUT CRIPTOGRAFADO</span>
                    </div>
                    <div className="flex gap-6 opacity-30 text-yellow-custom group-hover:opacity-60 transition-opacity">
                       <CreditCard size={24} />
                       <Layers size={24} />
                       <ShieldCheck size={24} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Guarantee Seal - Enhanced with User Requested Image */}
        <div className="mt-32 p-16 gold-glass rounded-[4rem] flex flex-col lg:flex-row items-center gap-14 premium-shadow relative overflow-hidden group hover:border-yellow-custom/60 transition-all duration-700">
           <div className="absolute inset-0 bg-gradient-to-r from-yellow-custom/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
           
           <div className="relative">
             <div className="w-48 h-48 md:w-80 md:h-80 flex-shrink-0 relative transition-all duration-700 hover:scale-105">
               <img 
                 src="https://iili.io/fmHRxae.png" 
                 className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(212,175,55,0.6)]" 
                 alt="Garantia de 7 Dias" 
               />
             </div>
           </div>

           <div className="text-center lg:text-left relative z-10">
             <div className="inline-flex items-center gap-3 text-yellow-custom mb-4 font-black text-xs uppercase tracking-[0.4em]">
               <ShieldCheck size={20} />
               RISCO ZERO GARANTIDO
             </div>
             <h4 className="text-white italic-black text-3xl md:text-4xl mb-6 uppercase tracking-tight group-hover:text-yellow-custom transition-colors">GARANTIA BLINDADA DE SATISFAÇÃO</h4>
             <p className="text-[14px] text-yellow-custom/40 font-bold uppercase leading-relaxed tracking-widest max-w-3xl">
               SUA JORNADA RUMO À ELITE DIGITAL ESTÁ PROTEGIDA. SE EM ATÉ 7 DIAS VOCÊ NÃO SENTIR QUE SUA IMAGEM SUBIU DE NÍVEL, DEVOLVEMOS 100% DO SEU DINHEIRO. SEM PERGUNTAS, SEM BUROCRACIA. O RISCO É TODO NOSSO.
             </p>
           </div>
        </div>
      </div>
    </section>
  );
};

const FAQ: React.FC = () => {
  const faqs = [
    { q: "O acesso é vitalício?", a: "Sim. Ao adquirir hoje, você terá acesso aos prompts e todas as atualizações futuras sem nenhuma cobrança adicional." },
    { q: "Preciso de um computador potente?", a: "Não. Você pode usar os prompts em ferramentas de IA que rodam direto no navegador ou em aplicativos mobile." },
    { q: "Posso usar para fins comerciais?", a: "Com certeza. As imagens geradas são suas e você pode usá-las para construir sua marca pessoal ou para seus clientes." },
    { q: "Como recebo o material?", a: "Imediatamente após a confirmação do pagamento, você recebe um link de acesso exclusivo em seu e-mail cadastrado." }
  ];

  return (
    <section id="faq" className="py-32 px-6 bg-gradient-to-t from-yellow-deep to-black">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-8xl italic-black tracking-tighter uppercase leading-none text-white">PERGUNTAS <br/><span className="text-yellow-custom">FREQUENTES</span></h2>
          <div className="h-2 w-24 bg-yellow-custom mx-auto mt-8"></div>
        </div>
        
        <div className="space-y-8">
          {faqs.map((item, i) => (
            <div key={i} className="bg-yellow-deep/40 border border-yellow-custom/10 p-10 rounded-[2.5rem] group cursor-pointer hover:border-yellow-custom transition-all duration-500 card-shine">
              <div className="flex justify-between items-center gap-6 mb-4">
                <h3 className="text-xl md:text-2xl italic-black uppercase tracking-tight text-white group-hover:text-yellow-custom transition-colors">{item.q}</h3>
                <ChevronDown size={32} className="text-yellow-custom/20 group-hover:text-yellow-custom transition-all group-hover:rotate-180" />
              </div>
              <p className="text-base md:text-lg text-yellow-custom/50 font-bold leading-relaxed uppercase tracking-[0.2em] hidden group-hover:block transition-all animate-in fade-in slide-in-from-top-4">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="py-24 px-6 border-t border-yellow-custom/20 text-center bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center gap-10 mb-20">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-yellow-custom rounded-xl flex items-center justify-center shadow-xl">
              <Layers className="text-black" size={28} />
            </div>
            <span className="italic-black text-4xl tracking-tighter uppercase text-white">PROMPT<span className="text-yellow-custom">SECRET</span></span>
          </div>
          
          <div className="flex justify-center gap-12 text-yellow-custom/40">
            <a href="#" className="hover:text-yellow-custom transition-all transform hover:scale-150"><Instagram size={36} /></a>
            <a href="#" className="hover:text-yellow-custom transition-all transform hover:scale-150"><Camera size={36} /></a>
          </div>
        </div>

        <div className="pt-16 border-t border-yellow-custom/10 flex flex-col md:flex-row items-center justify-between gap-10">
          <p className="text-[12px] text-yellow-custom/30 font-black uppercase tracking-[0.6em]">
            © 2024 PROMPT SECRET • DOMINANDO A IMAGEM DIGITAL
          </p>
          <div className="flex gap-10 text-[12px] text-yellow-custom/20 font-black uppercase tracking-[0.5em]">
            <a href="#" className="hover:text-yellow-custom transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-yellow-custom transition-colors">Políticas de Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  const [showStickyCTA, setShowStickyCTA] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const heroBottom = heroRef.current.offsetTop + heroRef.current.offsetHeight;
        setShowStickyCTA(window.scrollY > heroBottom - 200);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen selection:bg-yellow-custom selection:text-black">
      <TopBanner />
      <Header />
      <Hero heroRef={heroRef} />
      <Results />
      <EliteFeatures />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Footer />
      <StickyCTA show={showStickyCTA} />
    </div>
  );
};

export default App;