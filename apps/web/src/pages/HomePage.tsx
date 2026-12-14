import { ArrowRight, Clock3, EyeOff, Radio, ShieldCheck, Sparkles, Trophy } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';
import { brandLogoAlt, brandLogoUrl } from '../lib/branding';

type Contest = { id: string; name: string; year: number; phase: 'draft' | 'open' | 'closed'; resultsPublic: boolean; publicStatusEnabled: boolean; votingDeadline?: string; participants: number; submitted: number };
type Status = { countryId: string; country: string; flag: string; status: 'offline' | 'online' | 'voting' | 'submitted' };
type CountryListing = Pick<Status, 'countryId' | 'country' | 'flag'>;

export function HomePage() {
  const [contest, setContest] = useState<Contest | null>(null);
  const [statuses, setStatuses] = useState<Status[]>([]);
  const [countries, setCountries] = useState<CountryListing[]>([]);
  useEffect(() => {
    api<{ edition: Contest }>('/api/public/contest').then((data) => setContest(data.edition)).catch(() => undefined);
    api<{ statuses: Status[] }>('/api/public/status').then((data) => setStatuses(data.statuses)).catch(() => undefined);
    api<{ participants: CountryListing[] }>('/api/public/participants').then((data) => setCountries(data.participants)).catch(() => undefined);
  }, []);
  const submitted = statuses.filter((item) => item.status === 'submitted').length || contest?.submitted || 0;
  const phaseLabel = contest?.phase === 'open' ? 'Oylama açık' : contest?.phase === 'closed' ? 'Oylama kapandı' : 'Çok yakında';
  const deadline = useMemo(() => contest?.votingDeadline ? new Intl.DateTimeFormat('tr-TR', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(contest.votingDeadline)) : null, [contest]);
  const statusPublic = contest?.publicStatusEnabled === true && statuses.length > 0;
  const visibleStatuses = statusPublic
    ? statuses.slice(0, 6)
    : countries.slice(0, 6).map((item) => ({ ...item, status: 'offline' as const }));

  return (
    <>
      <section className="uk-hero relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 lg:grid-cols-[1fr_1fr] lg:px-8 lg:py-20">
        <div className="relative z-10">
          <p className="uk-eyebrow"><span aria-hidden="true" /> UNITED KINGDOM 2026</p>
          <h1 className="uk-headline font-display font-black uppercase">
            Sahne<span className="uk-headline-accent"> Birleşik<br />Krallık’ta.</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-pink-50/75 sm:text-lg">Helsinki’nin kazananı Birleşik Krallık. Nexavision’ın yeni sahnesine hoş geldin.</p>
          <div className="mt-7 flex flex-wrap gap-3"><Link to="/champions" className="btn-primary"><Trophy className="h-4 w-4" /> Şampiyonlar</Link><Link to="/participants" className="btn-secondary">Şarkıları keşfet <ArrowRight className="h-4 w-4" /></Link></div>
        </div>
        <div className="uk-poster">
          <div className="uk-poster-grooves" aria-hidden="true" />
          <div className="uk-poster-beams" aria-hidden="true" />
          <img src={brandLogoUrl} alt={brandLogoAlt} className="uk-poster-logo" fetchPriority="high" />
          <div className="uk-poster-caption"><Trophy className="h-5 w-5" aria-hidden="true" /><div><p>Helsinki şampiyonu</p><strong>Birleşik Krallık</strong></div><span aria-hidden="true">GB</span></div>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-5 px-5 pb-12 lg:grid-cols-2 lg:px-8" aria-label="Yarışma durumu">
        <div className="panel p-5 sm:p-7">
          <div className="broadcast-chip mb-5"><span className="status-dot bg-orange" /> {phaseLabel}</div>
          <h2 className="font-display text-2xl font-bold">{contest?.name ?? 'Yarışma durumu'}</h2>
          <div className="mt-4 flex flex-wrap gap-x-9 gap-y-4 border-t border-white/20 pt-5 text-sm text-pink-100/60">
            <span><strong className="hero-number mr-2 font-display text-2xl text-white">{contest?.participants ?? '—'}</strong>ülke</span>
            <span><strong className="hero-number mr-2 font-display text-2xl text-white">{submitted}</strong>jüri oyunu gönderdi</span>
            {deadline && <span className="flex items-center gap-2"><Clock3 className="h-4 w-4 text-orange" />Bitiş: {deadline}</span>}
          </div>
          <Link to="/jury" className="btn-secondary mt-6">Jüri odasına gir</Link>
        </div>
          <div className="panel relative w-full overflow-hidden p-5 sm:p-7">
            <div className="mb-5 flex items-center justify-between">
              <div><p className="eyebrow">{statusPublic ? 'Canlı jüri durumu' : 'Jüri ülkeleri'}</p><h2 className="mt-1 font-display text-2xl font-bold">{statusPublic ? 'Sahnenin dört bir yanı' : 'Herkese gösterim şu an kapalı'}</h2></div>
              <span className={`grid h-11 w-11 place-items-center rounded-full shadow-lg ${statusPublic ? 'bg-gradient-to-br from-pink to-orange shadow-pink/30' : 'border border-white/15 bg-white/10 text-pink-50/55'}`}>{statusPublic ? <Radio className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}</span>
            </div>
            <div className="space-y-2">{visibleStatuses.map((item, index) => (
              <div key={item.countryId} className="reveal-row flex items-center justify-between rounded-xl border border-white/20 bg-white/[.1] px-4 py-3 backdrop-blur-md" style={{ animationDelay: `${index * 65}ms` }}>
                <div className="flex items-center gap-3"><span className="text-2xl">{item.flag}</span><span className="font-bold">{item.country}</span></div>{statusPublic && <StatusBadge status={item.status} />}
              </div>
            ))}</div>
            {visibleStatuses.length === 0 && <p className="rounded-xl border border-dashed border-white/15 px-4 py-6 text-center text-sm text-pink-50/45">Katılımcı ülkeler henüz eklenmedi.</p>}
            {statusPublic && <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-gradient-to-r from-orange via-pink to-softpink transition-all" style={{ width: `${contest?.participants ? Math.round(submitted / contest.participants * 100) : 36}%` }} /></div>}
          </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">{features.map(({ Icon, title, copy }, index) => (
          <div key={title} className="panel overflow-hidden p-7 transition duration-300 hover:-translate-y-1">
            <span className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${index === 0 ? 'from-pink to-electric' : index === 1 ? 'from-violet to-pink' : 'from-coral to-orange'} shadow-lg`}><Icon className="h-6 w-6" /></span>
            <h3 className="mt-6 font-display text-xl font-bold">{title}</h3><p className="mt-3 leading-7 text-pink-50/60">{copy}</p>
          </div>
        ))}</div>
      </section>
    </>
  );
}

function StatusBadge({ status }: { status: Status['status'] }) {
  const styles = { offline: 'bg-white/10 text-pink-100/55', online: 'bg-softpink/15 text-softpink', voting: 'bg-orange/20 text-orange', submitted: 'bg-emerald-400/15 text-emerald-200' };
  const labels = { offline: 'Çevrim dışı', online: 'Çevrim içi', voting: 'Oyluyor', submitted: 'Gönderildi' };
  return <span className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${styles[status]}`}>{labels[status]}</span>;
}

const features: Array<{ Icon: LucideIcon; title: string; copy: string }> = [
  { Icon: Sparkles, title: 'Tüm şarkıları keşfet', copy: 'Sanatçılarla tanışın, şarkıları dinleyin ve oylamadan önce favorilerinizi bulun.' },
  { Icon: ShieldCheck, title: 'Güvenli jüri odası', copy: 'Her ülke için tek ve güvenli oy pusulası; yinelenen gönderimlere karşı doğrulanır ve korunur.' },
  { Icon: Trophy, title: 'Büyük açıklama', copy: 'Her puanın sıralamayı nasıl değiştirdiğini yayına hazır sonuç ekranında izleyin.' },
];
