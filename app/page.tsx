'use client';

import Link from 'next/link';
import { ArrowRight, Bot, ShieldCheck, Users, Sparkles, Lock, QrCode } from 'lucide-react';
import { useI18n } from '@/lib/i18n/i18n-context';
import { Navbar, Footer } from '@/components/site/navbar';
import { LiveTicker } from '@/components/home/live-ticker';
import { Leaderboard } from '@/components/home/leaderboard';
import { TrendingGrid, GroupDeals } from '@/components/home/marketplace';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  const { t } = useI18n();

  const features = [
    { icon: Bot, title: t('nav.ai'), desc: t('ai.subtitle') },
    { icon: Lock, title: t('escrow.title'), desc: t('escrow.subtitle') },
    { icon: QrCode, title: t('ref.title'), desc: t('ref.subtitle') },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.14),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 sm:py-32">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-primary/5 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-champagne">
            <Sparkles className="h-3.5 w-3.5 text-gold" /> AUREX
          </p>
          <h1 className="mx-auto max-w-4xl font-serif text-4xl font-bold leading-tight sm:text-6xl">
            <span className="gold-gradient-text">{t('hero.tagline')}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">{t('hero.subtitle')}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/escrow">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-8">
                {t('hero.cta')} <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/war-room">
              <Button size="lg" variant="outline" className="border-gold/40 text-champagne hover:bg-primary/10 hover:text-gold px-8">
                <Bot className="mr-2 h-4 w-4" /> {t('hero.cta2')}
              </Button>
            </Link>
          </div>

          <div className="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              { icon: ShieldCheck, value: '2,400+', label: t('hero.stat.sellers') },
              { icon: Sparkles, value: '$8.4M', label: t('hero.stat.volume') },
              { icon: Users, value: '100%', label: t('hero.stat.escrow') },
            ].map((s) => (
              <div key={s.label} className="card-surface rounded-xl p-6">
                <s.icon className="mx-auto h-6 w-6 text-gold" />
                <p className="mt-2 font-serif text-2xl font-bold text-champagne">{s.value}</p>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LiveTicker />
      <Leaderboard />
      <TrendingGrid />
      <GroupDeals />

      {/* Feature strip */}
      <section className="border-t border-gold/15 bg-card/30 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-3">
          {features.map((f) => (
            <Link key={f.title} href={f.title === t('nav.ai') ? '/war-room' : f.title === t('escrow.title') ? '/escrow' : '/referrals'}>
              <div className="card-surface group h-full rounded-xl p-6 transition-all hover:-translate-y-1 hover:border-gold/50">
                <f.icon className="h-8 w-8 text-gold" />
                <h3 className="mt-4 font-serif text-xl font-semibold text-champagne">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm text-gold opacity-0 transition-opacity group-hover:opacity-100">
                  Enter <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
