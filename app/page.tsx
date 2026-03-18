'use client';

import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import {
  Sparkles, Heart, Star, Check, X, ArrowDown, Gift,
  Clock, ShieldCheck, Zap, TrendingUp, Home, Scissors,
  BookOpen, DollarSign, ChevronRight, Crown, Users,
  Instagram, Quote
} from 'lucide-react';

/* ─── Animation helpers ─── */
function FadeUp({ children, delay = 0, className = '' }: {
  children: React.ReactNode; delay?: number; className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >{children}</motion.div>
  );
}

function ScaleIn({ children, delay = 0, className = '' }: {
  children: React.ReactNode; delay?: number; className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, scale: 0.88 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.34, 1.56, 0.64, 1] }}
      className={className}
    >{children}</motion.div>
  );
}

/* ─── Floating orbs ─── */
function FloatingOrbs() {
  const orbs = [
    { left: '12%', top: '18%', size: 280, color: 'rgba(212,121,106,0.10)', dur: 8 },
    { left: '78%', top: '12%', size: 240, color: 'rgba(212,184,224,0.14)', dur: 11 },
    { left: '68%', top: '68%', size: 320, color: 'rgba(245,230,200,0.15)', dur: 13 },
    { left: '18%', top: '78%', size: 190, color: 'rgba(201,162,39,0.07)', dur: 9 },
  ];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {orbs.map((o, i) => (
        <motion.div key={i}
          className="absolute rounded-full"
          style={{
            left: o.left, top: o.top, width: o.size, height: o.size,
            background: `radial-gradient(circle, ${o.color} 0%, transparent 70%)`,
            transform: 'translate(-50%,-50%)',
          }}
          animate={{ scale: [1, 1.15, 1], x: [0, 20, 0], y: [0, -15, 0] }}
          transition={{ duration: o.dur, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

/* ─── Gold divider ─── */
function GoldDivider() {
  return (
    <div className="flex items-center justify-center gap-3 my-2">
      <div className="h-px flex-1 max-w-16" style={{ background: 'linear-gradient(to right,transparent,#c9a227)' }} />
      <span style={{ color: '#c9a227', fontSize: '0.8rem' }}>✦ ✦ ✦</span>
      <div className="h-px flex-1 max-w-16" style={{ background: 'linear-gradient(to left,transparent,#c9a227)' }} />
    </div>
  );
}

/* ─── CTA Button ─── */
function CTAButton({ children, variant = 'gold', href = '#ofertas', className = '' }: {
  children: React.ReactNode; variant?: 'gold' | 'rose' | 'outline'; href?: string; className?: string;
}) {
  const bgs = {
    gold: 'linear-gradient(135deg,#c9a227 0%,#e8c85a 50%,#c9a227 100%)',
    rose: 'linear-gradient(135deg,#d4796a 0%,#e8958a 50%,#b85a4a 100%)',
    outline: 'transparent',
  };
  const shadows = {
    gold: '0 8px 32px rgba(201,162,39,0.35),0 2px 8px rgba(201,162,39,0.2)',
    rose: '0 8px 32px rgba(212,121,106,0.35)',
    outline: 'none',
  };
  return (
    <motion.a href={href}
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold cursor-pointer no-underline ${className}`}
      style={{
        background: bgs[variant],
        border: variant === 'outline' ? '2px solid #c9a227' : 'none',
        color: variant === 'outline' ? '#c9a227' : '#fff',
        boxShadow: shadows[variant],
        textDecoration: 'none',
      }}
    >{children}</motion.a>
  );
}

/* ─── Countdown ─── */
function CountdownTimer() {
  const [time, setTime] = useState({ h: 2, m: 47, s: 33 });
  useEffect(() => {
    const id = setInterval(() => {
      setTime(p => {
        let { h, m, s } = p;
        s--; if (s < 0) { s = 59; m--; } if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 2; m = 59; s = 59; } return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);
  const pad = (n: number) => String(n).padStart(2, '0');
  const units = [{ v: pad(time.h), l: 'horas' }, { v: pad(time.m), l: 'min' }, { v: pad(time.s), l: 'seg' }];
  return (
    <div className="flex items-center gap-3 justify-center">
      {units.map((u, i) => (
        <div key={i} className="flex items-center gap-3">
          <div className="text-center">
            <div className="text-4xl font-bold tabular-nums" style={{ color: '#c9a227', fontFamily: 'Cormorant Garamond,serif' }}>{u.v}</div>
            <div className="text-xs uppercase tracking-widest mt-0.5" style={{ color: '#a0684e' }}>{u.l}</div>
          </div>
          {i < 2 && <span className="text-3xl font-bold" style={{ color: '#c9a227' }}>:</span>}
        </div>
      ))}
    </div>
  );
}

function Stars({ n = 5 }: { n?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={13} fill={i < n ? '#c9a227' : 'none'} stroke={i < n ? '#c9a227' : '#ddd'} />
      ))}
    </div>
  );
}

function FaqItem({ q, a, delay = 0 }: { q: string; a: string; delay?: number }) {
  const [open, setOpen] = useState(false);
  return (
    <FadeUp delay={delay}>
      <div onClick={() => setOpen(!open)}
        className="rounded-2xl overflow-hidden cursor-pointer"
        style={{ border: '1px solid #e8d5c4', background: 'white' }}>
        <div className="flex items-center justify-between p-5 gap-3">
          <p className="font-semibold text-sm md:text-base" style={{ color: '#2c1a10' }}>{q}</p>
          <motion.div animate={{ rotate: open ? 135 : 0 }} transition={{ duration: 0.25 }}
            className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: open ? 'linear-gradient(135deg,#c9a227,#e8c85a)' : '#f5e6c8' }}>
            <ChevronRight size={14} style={{ color: open ? '#2c1a10' : '#c9a227' }} />
          </motion.div>
        </div>
        <motion.div initial={false}
          animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
          transition={{ duration: 0.28 }}
          style={{ overflow: 'hidden' }}>
          <p className="px-5 pb-5 text-sm leading-relaxed" style={{ color: '#6b3d2e' }}>{a}</p>
        </motion.div>
      </div>
    </FadeUp>
  );
}

/* ════════════════════════════ MAIN PAGE ════════════════════════════ */
export default function Page() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <main style={{ background: '#fdf8f5' }}>

      {/* ══════ HERO ══════ */}
      <section ref={heroRef}
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 pb-24 md:pb-0"
        style={{ background: 'linear-gradient(158deg,#fdf8f5 0%,#f5e0d0 40%,#ede0f5 100%)' }}>
        <FloatingOrbs />
        <motion.div
          className="absolute -top-20 -right-20 w-96 h-96 opacity-10 rounded-full"
          style={{ background: 'conic-gradient(from 0deg,#c9a227,#d4796a,#d4b8e0,#c9a227)' }}
          animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute -bottom-16 -left-16 w-64 h-64 opacity-8 rounded-full"
          style={{ background: 'conic-gradient(from 180deg,#d4b8e0,#c9a227,#d4796a,#d4b8e0)' }}
          animate={{ rotate: -360 }} transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
        />

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-10 text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-8 text-sm font-medium"
            style={{ background: 'rgba(201,162,39,0.12)', border: '1px solid rgba(201,162,39,0.3)', color: '#8a6a00' }}>
            <Sparkles size={14} /> Acesso imediato após a compra <Sparkles size={14} />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
            className="mb-6 leading-tight"
            style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(2.2rem,6vw,4rem)', color: '#2c1a10' }}>
            Aprenda Crochê e{' '}
            <em style={{ color: '#d4796a', fontStyle: 'italic' }}>Transforme</em>
            {' '}em Renda Extra
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
            className="mb-4 max-w-2xl mx-auto leading-relaxed"
            style={{ color: '#6b3d2e', fontFamily: 'Cormorant Garamond,serif', fontSize: 'clamp(1.1rem,2.5vw,1.4rem)' }}>
            Mesmo começando do zero, você pode aprender a criar peças lindas e monetizar essa habilidade — trabalhando de casa, no seu ritmo.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.35 }}
            className="text-sm mb-10" style={{ color: '#a0684e' }}>
            ✦ Acesso imediato &nbsp;·&nbsp; ✦ Bônus gratuitos &nbsp;·&nbsp; ✦ Planos a partir de R$10
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center">
            <CTAButton variant="rose" className="pulse-glow text-base px-10 py-5">
              <Heart size={18} fill="white" /> Quero Começar Agora
            </CTAButton>
            <CTAButton variant="outline" href="#como-funciona">
              Ver como funciona <ChevronRight size={16} />
            </CTAButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
            className="flex items-center justify-center gap-3 mt-8">
            <div className="flex -space-x-2">
              {['#f4c8c0', '#c9a0a6', '#f5e6c8', '#d4b8e0', '#e8b4b8'].map((c, i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2" style={{ background: c, borderColor: '#fdf8f5' }} />
              ))}
            </div>
            <p className="text-sm" style={{ color: '#6b3d2e' }}>
              <strong>+2.400 mulheres</strong> já aprenderam e estão lucrando
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10" style={{ color: '#c9a227' }}>
          <ArrowDown size={22} />
        </motion.div>
      </section>

      {/* ══════ BANNER ══════ */}
      <div className="py-5 px-4 text-center overflow-hidden"
        style={{ background: 'linear-gradient(90deg,#d4796a 0%,#c9a227 50%,#d4796a 100%)' }}>
        <p className="text-white font-semibold text-sm tracking-wide">
          🎁 BÔNUS GRATUITOS INCLUÍDOS &nbsp;·&nbsp; ⚡ ACESSO IMEDIATO &nbsp;·&nbsp; 💰 PLANO BÁSICO POR APENAS R$10,00
        </p>
      </div>

      {/* ══════ DOR / IDENTIFICAÇÃO ══════ */}
      <section className="py-20 px-4" style={{ background: '#fff8f5' }}>
        <div className="max-w-3xl mx-auto">
          <FadeUp className="text-center mb-12">
            <GoldDivider />
            <h2 className="mt-4 mb-4"
              style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(1.7rem,4vw,2.6rem)', color: '#2c1a10' }}>
              Você se identifica com alguma dessas situações?
            </h2>
            <p style={{ color: '#6b3d2e', fontFamily: 'Cormorant Garamond,serif', fontSize: '1.2rem' }}>
              Se sim, esse espaço foi criado para você.
            </p>
          </FadeUp>
          <div className="grid gap-4">
            {[
              { icon: DollarSign, text: 'Quer ganhar dinheiro extra sem sair de casa, mas não sabe por onde começar' },
              { icon: Clock, text: 'Não tem tempo para um segundo emprego e precisa de algo flexível' },
              { icon: Home, text: 'Quer trabalhar no seu ritmo, sem chefe e sem horário fixo' },
              { icon: Scissors, text: 'Sempre gostou de artesanato, mas nunca imaginou que poderia lucrar com isso' },
              { icon: TrendingUp, text: 'Sente que poderia fazer mais com o seu tempo — e transformar em renda real' },
              { icon: BookOpen, text: 'Não tem experiência e acha que é tarde demais para aprender algo novo' },
            ].map((item, i) => (
              <FadeUp key={i} delay={i * 0.07}>
                <div className="flex items-start gap-4 p-5 rounded-2xl"
                  style={{ background: 'white', border: '1px solid #f0e4d8', boxShadow: '0 2px 16px rgba(212,121,106,0.06)' }}>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg,#f5e6c8,#f4c8c0)' }}>
                    <item.icon size={18} style={{ color: '#d4796a' }} />
                  </div>
                  <p style={{ color: '#3d2010' }} className="leading-relaxed">{item.text}</p>
                </div>
              </FadeUp>
            ))}
          </div>
          <FadeUp delay={0.3} className="mt-12 text-center">
            <div className="inline-block px-8 py-6 rounded-3xl"
              style={{ background: 'linear-gradient(135deg,#fdf0e8,#ede0f5)', border: '1px solid #e8d5c4' }}>
              <p style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '1.3rem', color: '#2c1a10', fontStyle: 'italic' }}>
                "O crochê não é só um hobby bonito — é uma habilidade real, com mercado real. E <strong>você não precisa de experiência</strong> para começar."
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ══════ BENEFÍCIOS ══════ */}
      <section id="como-funciona" className="py-20 px-4"
        style={{ background: 'linear-gradient(180deg,#f5e6d0 0%,#ede0f5 100%)' }}>
        <div className="max-w-4xl mx-auto">
          <FadeUp className="text-center mb-14">
            <GoldDivider />
            <h2 className="mt-4 mb-3"
              style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(1.7rem,4vw,2.6rem)', color: '#2c1a10' }}>
              Dentro da plataforma você encontra
            </h2>
            <p style={{ color: '#6b3d2e', fontFamily: 'Cormorant Garamond,serif', fontSize: '1.2rem' }}>
              Tudo para sair do zero e começar a lucrar com crochê
            </p>
          </FadeUp>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: Scissors, title: 'Aprenda Crochê do Zero', desc: 'Passo a passo pensado para quem nunca pegou uma agulha. Linguagem simples, sem enrolação.' },
              { icon: DollarSign, title: 'Monetize sua Habilidade', desc: 'Descubra quais peças têm mais saída, como precificar e onde vender para lucrar de verdade.' },
              { icon: BookOpen, title: 'Conteúdo Prático e Objetivo', desc: 'Aprenda no seu ritmo, quando e onde quiser. Sem aulas longas e cansativas.' },
              { icon: TrendingUp, title: 'Ideias de Peças para Vender', desc: 'Tendências do mercado, peças com alta demanda e dicas para se destacar.' },
              { icon: Zap, title: 'Acesso Imediato', desc: 'Pague e entre. Sem espera, sem burocracia. Seu conteúdo estará disponível em segundos.' },
              { icon: Heart, title: 'Materiais e Suporte', desc: 'Conteúdos extras, orientações e inspiração constante dentro da plataforma.' },
            ].map((item, i) => (
              <ScaleIn key={i} delay={i * 0.08}>
                <div className="p-6 rounded-2xl h-full"
                  style={{
                    background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255,255,255,0.9)', boxShadow: '0 4px 24px rgba(212,121,106,0.07)',
                  }}>
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                    style={{ background: 'linear-gradient(135deg,#f4c8c0,#d4b8e0)' }}>
                    <item.icon size={22} style={{ color: '#b85a4a' }} />
                  </div>
                  <h3 className="font-semibold mb-2 text-lg"
                    style={{ color: '#2c1a10', fontFamily: 'Playfair Display,serif' }}>{item.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#6b3d2e' }}>{item.desc}</p>
                </div>
              </ScaleIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ GALLERY ══════ */}
      <section className="py-16 px-4 overflow-hidden" style={{ background: '#fdf8f5' }}>
        <FadeUp className="text-center mb-8">
          <p className="text-xs uppercase tracking-widest mb-2" style={{ color: '#c9a227' }}>Inspiração Visual</p>
          <h2 style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(1.5rem,3.5vw,2.2rem)', color: '#2c1a10' }}>
            Peças que você pode criar — e vender
          </h2>
        </FadeUp>
        <div className="flex gap-4 overflow-x-auto pb-4" style={{ scrollbarWidth: 'none' }}>
          {[
            'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
            'https://images.unsplash.com/photo-1620735692151-26a7e0748429?w=400&q=80',
            'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=400&q=80',
            'https://images.unsplash.com/photo-1576016770956-debb63d92058?w=400&q=80',
            'https://images.unsplash.com/photo-1615486511484-92e172cc4b0f?w=400&q=80',
          ].map((src, i) => (
            <motion.div key={i} whileHover={{ scale: 1.04, y: -4 }}
              className="flex-shrink-0 w-52 h-64 rounded-2xl overflow-hidden"
              style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.10)' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={`Crochê ${i + 1}`} className="w-full h-full object-cover" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════ BÔNUS ══════ */}
      <section className="py-20 px-4"
        style={{ background: 'linear-gradient(135deg,#2c1a10 0%,#4a2018 60%,#3d1060 100%)' }}>
        <div className="max-w-4xl mx-auto">
          <FadeUp className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-6 text-sm"
              style={{ background: 'rgba(201,162,39,0.18)', border: '1px solid rgba(201,162,39,0.35)', color: '#e8c85a' }}>
              <Gift size={14} /> Bônus Exclusivos
            </div>
            <h2 className="mb-3"
              style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(1.7rem,4vw,2.6rem)', color: '#fdf8f5' }}>
              Além do conteúdo principal, você leva{' '}
              <span className="gold-shimmer">tudo isso de graça</span>
            </h2>
            <p style={{ color: '#e8d5c4', fontFamily: 'Cormorant Garamond,serif', fontSize: '1.15rem' }}>
              Bônus liberados automaticamente dentro da sua área de membros
            </p>
          </FadeUp>
          <div className="grid md:grid-cols-2 gap-5">
            {[
              { icon: TrendingUp, title: 'Guia de Peças Mais Vendidas', desc: 'Descubra quais produtos têm maior demanda e geram mais lucro no mercado.', value: 'R$47' },
              { icon: BookOpen, title: 'Checklist para Iniciantes', desc: 'Um guia passo a passo com tudo que você precisa para dar seus primeiros pontos.', value: 'R$27' },
              { icon: Instagram, title: 'Guia de Divulgação nas Redes', desc: 'Como usar o Instagram e WhatsApp para vender suas peças sem gastar nada.', value: 'R$37' },
              { icon: DollarSign, title: 'Planilha de Precificação', desc: 'Saiba exatamente quanto cobrar por cada peça para ter lucro real.', value: 'R$29' },
              { icon: Sparkles, title: 'Peças Sazonais Lucrativas', desc: 'Produtos especiais para datas comemorativas — quando a demanda dispara.', value: 'R$19' },
              { icon: Users, title: 'Materiais Complementares', desc: 'Conteúdos extras atualizados constantemente dentro da plataforma.', value: 'R$39' },
            ].map((b, i) => (
              <FadeUp key={i} delay={i * 0.07}>
                <div className="flex gap-4 p-5 rounded-2xl"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(201,162,39,0.22)', backdropFilter: 'blur(8px)' }}>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg,rgba(201,162,39,0.3),rgba(212,121,106,0.3))' }}>
                    <b.icon size={20} style={{ color: '#e8c85a' }} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold mb-1 text-sm" style={{ color: '#fdf8f5', fontFamily: 'Playfair Display,serif' }}>{b.title}</h3>
                      <span className="text-xs px-2 py-0.5 rounded-full flex-shrink-0"
                        style={{ background: 'rgba(201,162,39,0.2)', color: '#e8c85a', border: '1px solid rgba(201,162,39,0.3)' }}>Grátis</span>
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: '#e8d5c4' }}>{b.desc}</p>
                    <p className="text-xs mt-1.5 line-through" style={{ color: '#a0684e' }}>Valor: {b.value}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
          <FadeUp delay={0.3} className="mt-10 text-center">
            <div className="inline-block px-8 py-4 rounded-2xl"
              style={{ background: 'rgba(201,162,39,0.12)', border: '1px solid rgba(201,162,39,0.3)' }}>
              <p className="text-sm" style={{ color: '#e8d5c4' }}>Valor total dos bônus:</p>
              <p className="text-2xl font-bold line-through" style={{ color: '#a0684e' }}>R$ 198,00</p>
              <p className="text-xl font-bold" style={{ color: '#e8c85a' }}>Você paga: R$ 0,00</p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ══════ DEPOIMENTOS ══════ */}
      <section className="py-20 px-4" style={{ background: '#fff8f5' }}>
        <div className="max-w-4xl mx-auto">
          <FadeUp className="text-center mb-12">
            <GoldDivider />
            <h2 className="mt-4" style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(1.7rem,4vw,2.5rem)', color: '#2c1a10' }}>
              Elas já transformaram o crochê em renda
            </h2>
          </FadeUp>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Mariana S.', city: 'São Paulo, SP', text: 'Em menos de um mês vendendo toalhinhas de crochê, já recuperei o valor do curso e ainda sobrou. Não acreditei quando vi o primeiro Pix cair!', stars: 5, color: '#f4c8c0' },
              { name: 'Fernanda A.', city: 'Belo Horizonte, MG', text: 'Sempre achei que não tinha jeito para artesanato. Hoje faço peças incríveis e vendo pelas redes sociais. O guia de divulgação foi fundamental.', stars: 5, color: '#d4b8e0' },
              { name: 'Carla R.', city: 'Fortaleza, CE', text: 'O melhor investimento que fiz esse ano. Por um valor mínimo, aprendi algo que mudou minha rotina. Recomendo de olhos fechados!', stars: 5, color: '#f5e6c8' },
            ].map((t, i) => (
              <ScaleIn key={i} delay={i * 0.1}>
                <div className="p-6 rounded-2xl h-full flex flex-col"
                  style={{ background: 'white', border: '1px solid #f0e4d8', boxShadow: '0 4px 24px rgba(212,121,106,0.06)' }}>
                  <Quote size={24} style={{ color: t.color, marginBottom: '12px' }} />
                  <p className="flex-1 text-sm leading-relaxed mb-4" style={{ color: '#3d2010' }}>"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                      style={{ background: t.color, color: '#2c1a10' }}>{t.name[0]}</div>
                    <div>
                      <p className="font-semibold text-sm" style={{ color: '#2c1a10' }}>{t.name}</p>
                      <p className="text-xs" style={{ color: '#a0684e' }}>{t.city}</p>
                    </div>
                    <div className="ml-auto"><Stars n={t.stars} /></div>
                  </div>
                </div>
              </ScaleIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ URGÊNCIA ══════ */}
      <section className="py-16 px-4 text-center"
        style={{ background: 'linear-gradient(135deg,#fdf0e8,#ede0f5)' }}>
        <FadeUp className="max-w-2xl mx-auto">
          <div className="mb-6 flex items-center justify-center gap-2">
            <Clock size={20} style={{ color: '#d4796a' }} />
            <span className="font-semibold" style={{ color: '#d4796a' }}>Oferta por tempo limitado</span>
          </div>
          <h2 className="mb-4"
            style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(1.5rem,3.5vw,2.2rem)', color: '#2c1a10' }}>
            Esta oferta expira em:
          </h2>
          <CountdownTimer />
          <p className="mt-6 leading-relaxed max-w-xl mx-auto"
            style={{ color: '#6b3d2e', fontFamily: 'Cormorant Garamond,serif', fontSize: '1.2rem' }}>
            Por menos do que muitos gastos do dia a dia, você pode dar hoje o primeiro passo para aprender uma habilidade que pode se transformar em renda real.
          </p>
          <div className="mt-8">
            <CTAButton variant="rose" className="pulse-glow">
              <Heart size={18} fill="white" /> Quero Aproveitar Agora
            </CTAButton>
          </div>
        </FadeUp>
      </section>

      {/* ══════ PLANOS ══════ */}
      <section id="ofertas" className="py-24 px-4" style={{ background: '#2c1a10' }}>
        <div className="max-w-4xl mx-auto">
          <FadeUp className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-6 text-sm"
              style={{ background: 'rgba(201,162,39,0.15)', border: '1px solid rgba(201,162,39,0.3)', color: '#e8c85a' }}>
              <Crown size={14} /> Escolha seu plano
            </div>
            <h2 className="mb-3"
              style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(1.7rem,4vw,2.6rem)', color: '#fdf8f5' }}>
              Invista em você — com muito pouco
            </h2>
            <p style={{ color: '#e8d5c4', fontFamily: 'Cormorant Garamond,serif', fontSize: '1.15rem' }}>
              Escolha o plano que faz sentido para o seu momento
            </p>
          </FadeUp>

          <div className="grid md:grid-cols-2 gap-8">
            {/* BÁSICO */}
            <ScaleIn delay={0.1}>
              <div className="p-8 rounded-3xl flex flex-col h-full"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.15)' }}>
                <p className="text-xs uppercase tracking-widest mb-2" style={{ color: '#e8d5c4' }}>Plano</p>
                <h3 style={{ fontFamily: 'Playfair Display,serif', fontSize: '2rem', color: '#fdf8f5' }}>Básico</h3>
                <div className="flex items-end gap-1 mt-4 mb-1">
                  <span className="text-5xl font-bold" style={{ color: '#fdf8f5', fontFamily: 'Cormorant Garamond,serif' }}>R$10</span>
                  <span style={{ color: '#c9a0a6', marginBottom: '8px' }}>,00</span>
                </div>
                <p className="text-sm mb-8" style={{ color: '#c9a0a6' }}>pagamento único · acesso imediato</p>
                <ul className="space-y-3 flex-1 mb-8">
                  {['Acesso ao conteúdo principal', 'Aulas e materiais na plataforma', 'Liberação imediata após a compra', 'Acesso prático e rápido', 'Bônus (selecionados)'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm" style={{ color: '#e8d5c4' }}>
                      <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: 'rgba(212,121,106,0.3)' }}>
                        <Check size={12} style={{ color: '#f4c8c0' }} />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
                <CTAButton variant="rose" href="https://pay.hotmart.com/basico" className="w-full">
                  Quero o Básico por R$10,00
                </CTAButton>
              </div>
            </ScaleIn>

            {/* PREMIUM */}
            <ScaleIn delay={0.2}>
              <div className="relative p-8 rounded-3xl flex flex-col h-full"
                style={{
                  background: 'linear-gradient(135deg,rgba(201,162,39,0.14) 0%,rgba(212,184,224,0.08) 100%)',
                  border: '2px solid rgba(201,162,39,0.5)',
                  boxShadow: '0 0 40px rgba(201,162,39,0.18)',
                }}>
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-1.5 rounded-full text-sm font-semibold"
                  style={{ background: 'linear-gradient(90deg,#c9a227,#e8c85a)', color: '#2c1a10' }}>
                  ✦ Melhor escolha
                </div>
                <p className="text-xs uppercase tracking-widest mb-2" style={{ color: '#e8c85a' }}>Plano</p>
                <h3 style={{ fontFamily: 'Playfair Display,serif', fontSize: '2rem', color: '#fdf8f5' }}>Premium</h3>
                <div className="flex items-end gap-1 mt-4 mb-1">
                  <span className="text-5xl font-bold gold-shimmer" style={{ fontFamily: 'Cormorant Garamond,serif' }}>R$19</span>
                  <span style={{ color: '#e8c85a', marginBottom: '8px' }}>,99</span>
                </div>
                <p className="text-sm mb-8" style={{ color: '#c9a0a6' }}>pagamento único · acesso imediato</p>
                <ul className="space-y-3 flex-1 mb-8">
                  {['Tudo do Plano Básico', 'Todos os 6 bônus exclusivos', 'Conteúdos extras na plataforma', 'Materiais complementares completos', 'Experiência mais completa e acelerada', 'Acesso imediato após a compra'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm" style={{ color: '#e8d5c4' }}>
                      <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: 'rgba(201,162,39,0.3)', border: '1px solid rgba(201,162,39,0.4)' }}>
                        <Check size={12} style={{ color: '#e8c85a' }} />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
                <CTAButton variant="gold" href="https://pay.hotmart.com/premium" className="w-full pulse-glow">
                  <Crown size={16} /> Quero o Premium por R$19,99
                </CTAButton>
              </div>
            </ScaleIn>
          </div>

          <FadeUp delay={0.3} className="mt-10 text-center">
            <div className="flex items-center justify-center gap-3" style={{ color: '#e8d5c4' }}>
              <ShieldCheck size={18} style={{ color: '#c9a227' }} />
              <span className="text-sm">Compra 100% segura · Pagamento protegido · Acesso imediato garantido</span>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ══════ COMPARATIVO ══════ */}
      <section className="py-20 px-4" style={{ background: '#fdf8f5' }}>
        <div className="max-w-2xl mx-auto">
          <FadeUp className="text-center mb-10">
            <GoldDivider />
            <h2 className="mt-4"
              style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(1.5rem,3.5vw,2.2rem)', color: '#2c1a10' }}>
              Compare os planos
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="rounded-3xl overflow-hidden"
              style={{ border: '1px solid #e8d5c4', boxShadow: '0 8px 40px rgba(212,121,106,0.07)' }}>
              <div className="grid grid-cols-3" style={{ background: '#2c1a10' }}>
                <div className="p-4 text-sm font-medium" style={{ color: '#e8d5c4' }}>Recurso</div>
                <div className="p-4 text-center text-sm font-medium" style={{ color: '#f4c8c0' }}>Básico · R$10</div>
                <div className="p-4 text-center text-sm font-semibold" style={{ color: '#e8c85a' }}>Premium · R$19,99</div>
              </div>
              {[
                { label: 'Conteúdo principal', b: true, p: true },
                { label: 'Acesso imediato', b: true, p: true },
                { label: 'Bônus gratuitos', b: 'Selecionados', p: 'Completo (6)' },
                { label: 'Conteúdos extras', b: false, p: true },
                { label: 'Materiais complementares', b: false, p: true },
                { label: 'Melhor custo-benefício', b: false, p: true },
              ].map((r, i) => (
                <div key={i} className="grid grid-cols-3"
                  style={{ background: i % 2 === 0 ? 'white' : '#fdf8f5', borderTop: '1px solid #f0e4d8' }}>
                  <div className="p-4 text-sm" style={{ color: '#3d2010' }}>{r.label}</div>
                  <div className="p-4 flex justify-center items-center">
                    {typeof r.b === 'string'
                      ? <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: '#f5e6c8', color: '#8a6a00' }}>{r.b}</span>
                      : r.b ? <Check size={18} style={{ color: '#d4796a' }} /> : <X size={16} style={{ color: '#e8d5c4' }} />}
                  </div>
                  <div className="p-4 flex justify-center items-center">
                    {typeof r.p === 'string'
                      ? <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: 'rgba(201,162,39,0.15)', color: '#8a6a00', border: '1px solid rgba(201,162,39,0.3)' }}>{r.p}</span>
                      : r.p ? <Check size={18} style={{ color: '#c9a227' }} /> : <X size={16} style={{ color: '#e8d5c4' }} />}
                  </div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ══════ FAQ ══════ */}
      <section className="py-20 px-4" style={{ background: 'linear-gradient(180deg,#fdf8f5,#f5e6d0)' }}>
        <div className="max-w-2xl mx-auto">
          <FadeUp className="text-center mb-12">
            <GoldDivider />
            <h2 className="mt-4"
              style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(1.5rem,3.5vw,2.2rem)', color: '#2c1a10' }}>
              Perguntas frequentes
            </h2>
          </FadeUp>
          <div className="space-y-4">
            {[
              { q: 'Preciso ter experiência com crochê?', a: 'Não! O conteúdo foi pensado especialmente para quem nunca pegou uma agulha. Você aprende do absoluto zero.' },
              { q: 'Como funciona o acesso?', a: 'Após confirmar o pagamento, você recebe acesso imediato à plataforma. Sem espera, sem burocracia.' },
              { q: 'Os bônus são realmente gratuitos?', a: 'Sim! Os bônus são liberados automaticamente dentro da sua área de membros, sem custo adicional.' },
              { q: 'Consigo realmente lucrar com crochê?', a: 'Sim! Peças de crochê têm alta demanda. Com as orientações certas, você pode vender online, para amigos e em feiras.' },
              { q: 'Posso acessar pelo celular?', a: 'Sim, a plataforma é 100% responsiva. Você estuda de onde quiser, na hora que quiser.' },
              { q: 'E se eu não gostar?', a: 'Por se tratar de um produto digital de baixo investimento, sugerimos que aproveite ao máximo o conteúdo. Nosso suporte está disponível para ajudá-la.' },
            ].map((f, i) => <FaqItem key={i} q={f.q} a={f.a} delay={i * 0.05} />)}
          </div>
        </div>
      </section>

      {/* ══════ CTA FINAL ══════ */}
      <section className="py-24 px-4 text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(158deg,#3d1060 0%,#2c1a10 50%,#4a2018 100%)' }}>
        <FloatingOrbs />
        <div className="relative z-10 max-w-3xl mx-auto">
          <FadeUp>
            <motion.div
              animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="w-16 h-16 mx-auto mb-8 rounded-full flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg,#c9a227,#e8c85a)' }}>
              <Sparkles size={28} style={{ color: '#2c1a10' }} />
            </motion.div>
            <h2 className="mb-4"
              style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(2rem,5vw,3rem)', color: '#fdf8f5' }}>
              Sua nova renda começa{' '}
              <em style={{ color: '#e8c85a' }}>hoje</em>
            </h2>
            <p className="mb-10"
              style={{ color: '#e8d5c4', fontFamily: 'Cormorant Garamond,serif', fontSize: '1.2rem' }}>
              Acesso imediato · Valor acessível · Bônus gratuitos · Sem risco
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <CTAButton variant="rose" href="https://pay.hotmart.com/basico" className="text-base px-10 py-5">
                <Heart size={18} fill="white" /> Plano Básico — R$10,00
              </CTAButton>
              <CTAButton variant="gold" href="https://pay.hotmart.com/premium" className="text-base px-10 py-5 pulse-glow">
                <Crown size={18} /> Plano Premium — R$19,99
              </CTAButton>
            </div>
            <p className="mt-8 text-sm" style={{ color: '#a0684e' }}>
              🔒 Compra segura · ⚡ Acesso imediato · 🎁 Bônus já liberados
            </p>
          </FadeUp>
        </div>
      </section>

      {/* ══════ FOOTER ══════ */}
      <footer className="py-10 px-4 text-center" style={{ background: '#1a0d06' }}>
        <p className="mb-2" style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '1.15rem', color: '#c9a0a6' }}>
          <span className="gold-shimmer font-semibold">Crochê &amp; Renda</span>
        </p>
        <p className="text-xs" style={{ color: '#6b3d2e' }}>
          © {new Date().getFullYear()} · Todos os direitos reservados · Produto digital com acesso imediato
        </p>
        <div className="flex justify-center gap-6 mt-4">
          {['Política de Privacidade', 'Termos de Uso', 'Contato'].map((l, i) => (
            <a key={i} href="#" className="text-xs transition-opacity hover:opacity-70" style={{ color: '#6b3d2e' }}>{l}</a>
          ))}
        </div>
      </footer>

      {/* ══════ STICKY MOBILE CTA ══════ */}
      <div className="fixed bottom-0 left-0 right-0 z-50 p-3 md:hidden"
        style={{
          background: 'rgba(44,26,16,0.97)', backdropFilter: 'blur(10px)',
          borderTop: '1px solid rgba(201,162,39,0.3)',
        }}>
        <CTAButton variant="gold" href="#ofertas" className="w-full pulse-glow text-sm py-3.5">
          <Zap size={15} /> Ver Planos — a partir de R$10,00
        </CTAButton>
      </div>
    </main>
  );
}
