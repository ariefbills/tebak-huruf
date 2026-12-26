import { ArrowRight, Clock, Dices, Heart, Keyboard, Trophy, Wifi } from 'lucide-react';

interface RulesViewProps {
  onStartPlay: () => void;
}

const RULES = [
  {
    icon: Dices,
    gradient: 'from-[#2563EB] to-[#06B6D4]',
    title: '01. Undian Giliran Pertama',
    body: 'Untuk permainan 2–4 pemain, sistem akan mengundi urutan bermain secara adil lengkap dengan efek suara dan sorotan animasi warna-warni.',
  },
  {
    icon: Keyboard,
    gradient: 'from-[#059669] to-[#34D399]',
    title: '02. Tebak Huruf di Layar atau Keyboard',
    body: 'Klik huruf A–Z di layar atau tekan tombol huruf pada papan ketik komputer. Jika tepat, seluruh kotak huruf yang cocok langsung terbuka dengan animasi dan nada riang!',
  },
  {
    icon: Heart,
    gradient: 'from-[#EC4899] to-[#F43F5E]',
    title: '03. Nyawa Sesuai Banyaknya Huruf',
    body: 'Jumlah nyawa sama persis dengan banyaknya huruf pada kata rahasia. Tebakan salah membuat huruf langsung menghilang dari pilihan dan nyawa berkurang satu.',
  },
  {
    icon: Clock,
    gradient: 'from-[#F59E0B] to-[#EA580C]',
    title: '04. Ronde & Waktu Berpikir Kustom',
    body: 'Atur jumlah ronde dari 1 hingga 20 ronde per pemain serta waktu berpikir 10–300 detik atau Tanpa Batas. Timer kilat (≤20 detik) memberikan pengali bonus kecepatan ×1,35!',
  },
  {
    icon: Wifi,
    gradient: 'from-[#7C3AED] to-[#6366F1]',
    title: '05. Bank Kata Segar dari Internet',
    body: 'Tersedia 20 kategori edukatif plus Campuran. Sistem secara berkala mengambil kata baru dari internet agar koleksi terus bertambah menuju 50+ kata per level dan meminimalkan pengulangan.',
  },
  {
    icon: Trophy,
    gradient: 'from-[#0D9488] to-[#2563EB]',
    title: '06. Pergantian Giliran & Papan Peringkat',
    body: 'Di akhir setiap giliran akan tampil fakta menarik lalu giliran beralih ke pemain berikutnya. Seluruh skor akhir tercatat di Papan Peringkat.',
  },
];

export function RulesView({ onStartPlay }: RulesViewProps) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-8">
        <p className="text-xs font-bold text-[#7C3AED]">Panduan Singkat</p>
        <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Cara Bermain TEBAK HURUF
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Seru, penuh warna, dan edukatif untuk anak-anak, remaja, orang tua, hingga lansia.
        </p>
      </div>

      <div className="space-y-4">
        {RULES.map((rule) => {
          const Icon = rule.icon;
          return (
            <div
              key={rule.title}
              className="flex items-start gap-4 rounded-3xl border border-white/80 bg-white/95 p-5 shadow-sm sm:p-6"
            >
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-sm ${rule.gradient}`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-extrabold text-slate-900">{rule.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{rule.body}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 rounded-3xl border border-white/80 bg-white/95 p-6 shadow-sm">
        <h2 className="font-display text-lg font-extrabold text-slate-900">Rumus Perhitungan Poin</h2>
        <div className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
          <div className="rounded-2xl bg-blue-50/70 px-4 py-3">
            <p className="font-bold text-slate-900">Huruf Benar Terbuka</p>
            <p className="font-mono text-xs text-slate-600">+20 poin × jumlah kotak terbuka</p>
          </div>
          <div className="rounded-2xl bg-emerald-50/70 px-4 py-3">
            <p className="font-bold text-slate-900">Bonus Menuntaskan Kata</p>
            <p className="font-mono text-xs text-slate-600">+100 × level kesulitan (100 / 200 / 300)</p>
          </div>
          <div className="rounded-2xl bg-amber-50/70 px-4 py-3">
            <p className="font-bold text-slate-900">Bonus Kecepatan Waktu</p>
            <p className="font-mono text-xs text-slate-600">Hingga +300 poin (×1,35 untuk timer ≤20d)</p>
          </div>
          <div className="rounded-2xl bg-pink-50/70 px-4 py-3">
            <p className="font-bold text-slate-900">Bonus Sisa Nyawa</p>
            <p className="font-mono text-xs text-slate-600">+25 poin × setiap nyawa tersisa</p>
          </div>
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Opsional: Membuka petunjuk edukatif mengurangi 50 poin pada giliran tersebut.
        </p>

        <div className="mt-6">
          <button
            type="button"
            onClick={onStartPlay}
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#EC4899] px-7 py-3.5 font-display text-sm font-extrabold text-white tile-raised-violet cursor-pointer hover:brightness-105"
          >
            <span>Mulai Bermain</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
