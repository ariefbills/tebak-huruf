import { ArrowRight, Clock, Dices, Heart, Keyboard, Trophy } from 'lucide-react';

interface RulesViewProps {
  onStartPlay: () => void;
}

const RULES = [
  {
    icon: Dices,
    title: '01. Undian Giliran Pertama',
    body: 'Untuk permainan 2–4 pemain, sistem akan mengundi urutan bermain secara adil sebelum ronde dimulai. Efek suara dan sorotan animasi akan menampilkan siapa yang menebak pertama.',
  },
  {
    icon: Keyboard,
    title: '02. Tebak Huruf di Layar atau Keyboard',
    body: 'Kotak kosong menampilkan jumlah huruf dan spasi kata rahasia. Klik huruf A–Z di layar atau tekan tombol huruf pada papan ketik komputer Anda. Jika benar, semua kotak huruf tersebut langsung terbuka!',
  },
  {
    icon: Heart,
    title: '03. Nyawa Sesuai Banyaknya Huruf',
    body: 'Jumlah nyawa setiap giliran sama persis dengan banyaknya huruf pada kata rahasia (tidak termasuk spasi). Jika tebakan salah, huruf tersebut langsung hilang dari pilihan dan nyawa berkurang satu.',
  },
  {
    icon: Clock,
    title: '04. Waktu Berpikir Kustom & Bonus Kecepatan',
    body: 'Atur batas waktu mulai dari 30 detik, 60 detik, 90 detik, 120 detik, atau Tanpa Batas agar nyaman untuk anak-anak maupun lansia. Semakin cepat kata tertebak, semakin besar bonus kecepatan yang diraih.',
  },
  {
    icon: Trophy,
    title: '05. Pergantian Giliran & Papan Peringkat',
    body: 'Setelah seorang pemain menyelesaikan kata, waktu habis, atau nyawa habis, fakta edukatif akan tampil lalu permainan otomatis beralih ke pemain berikutnya. Skor akhir disimpan ke papan peringkat.',
  },
];

export function RulesView({ onStartPlay }: RulesViewProps) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-8">
        <p className="text-xs font-semibold text-[#1D4ED8]">Panduan Singkat</p>
        <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Cara Bermain TEBAK HURUF
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Dirancang agar seru, edukatif, dan mudah dimainkan oleh semua umur bersama keluarga maupun teman.
        </p>
      </div>

      <div className="space-y-4">
        {RULES.map((rule) => {
          const Icon = rule.icon;
          return (
            <div
              key={rule.title}
              className="flex items-start gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D4ED8]">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">{rule.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{rule.body}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Scoring Formula Summary */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="font-display text-lg font-bold text-slate-900">Rumus Perhitungan Poin</h2>
        <div className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
          <div className="rounded-xl bg-slate-50 px-4 py-3">
            <p className="font-bold text-slate-900">Huruf Benar Terbuka</p>
            <p className="font-mono text-xs text-slate-600">+20 poin × jumlah kotak terbuka</p>
          </div>
          <div className="rounded-xl bg-slate-50 px-4 py-3">
            <p className="font-bold text-slate-900">Bonus Menuntaskan Kata</p>
            <p className="font-mono text-xs text-slate-600">+100 × level kesulitan (100 / 200 / 300)</p>
          </div>
          <div className="rounded-xl bg-slate-50 px-4 py-3">
            <p className="font-bold text-slate-900">Bonus Kecepatan Waktu</p>
            <p className="font-mono text-xs text-slate-600">Hingga +300 poin sesuai sisa waktu</p>
          </div>
          <div className="rounded-xl bg-slate-50 px-4 py-3">
            <p className="font-bold text-slate-900">Bonus Sisa Nyawa</p>
            <p className="font-mono text-xs text-slate-600">+25 poin × setiap nyawa tersisa</p>
          </div>
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Opsional: Membuka petunjuk edukatif selama giliran akan mengurangi 50 poin dari giliran tersebut.
        </p>

        <div className="mt-6">
          <button
            type="button"
            onClick={onStartPlay}
            className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-6 py-3 font-display text-sm font-bold text-white tile-raised-primary cursor-pointer hover:bg-[#1E40AF]"
          >
            <span>Mulai Bermain</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
