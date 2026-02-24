import { useEffect } from 'react';

// База данных твоих казино
const casinos = [
  {
    id: 'fugu',
    name: 'FUGU BONANZA 🎣',
    isHighlight: true, // Выделено как новинка
    features: [
      'Множители до х500 — в любой фазе игры',
      'Три варианта Buy Bonus — выбирай сам',
      'Современный визуал — сочно, свежо, удобно'
    ],
    promo: 'GENA',
    bonus: '100 FS',
    link: 'https://fugu-way-six.com/c49c3926d',
    extraText: '💎 При регистрации вводи GENA и забирай 100FS! 💎'
  },
  {
    id: 'coinsgame',
    name: 'COINSGAME 🌟',
    features: [
      'Огромный выбор слотов',
      'Криптоплатежи без лимитов',
      'Велкам до 400%'
    ],
    promo: 'GENA',
    link: 'https://coinsgame10.com/c/2505669_389f2717/tg&regtag=GENA&signup',
  },
  {
    id: 'stake',
    name: 'STAKE 😈',
    features: ['Проверено временем', 'Моментальные выплаты'],
    promo: 'GENA',
    link: 'https://stake1067.com/?c=38dca3d358&offer=gena',
  },
  {
    id: 'qzino',
    name: 'QZINO ▶️',
    features: ['Топовые провайдеры', 'Ежедневные акции'],
    link: 'https://qzino-partners.com/tsfaokrro',
  },
  {
    id: 'vavada',
    name: 'VAVADA 🏆',
    features: ['Легендарный проект', 'Турниры на реальные деньги'],
    link: 'https://bit.ly/GenaVAVADA',
  }
];

export default function App() {
  // Настройка Telegram Web App
  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    if (tg) {
      tg.expand();
      tg.setHeaderColor('#0b0f19');
    }
  }, []);

  // Открытие ссылок
  const openLink = (url) => {
    const tg = window.Telegram?.WebApp;
    if (tg?.openLink) {
      tg.openLink(url);
    } else {
      window.open(url, '_blank');
    }
  };

  // Копирование промокода
  const copyPromo = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      const tg = window.Telegram?.WebApp;
      if (tg) {
        if (tg.HapticFeedback) tg.HapticFeedback.impactOccurred('light');
        tg.showAlert(`✅ Промокод ${text} скопирован! Введи его при регистрации.`);
      } else {
        alert(`Промокод ${text} скопирован!`);
      }
    });
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-white font-sans p-4 pb-12">
      
      {/* ===== НОВАЯ ИМЕННАЯ ШАПКА ===== */}
      <div className="mb-6 pt-3 text-center">
        <h1 className="text-3xl font-black tracking-wider uppercase mb-2 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-200">
          Добро пожаловать!
        </h1>
        <p className="text-sm text-slate-300 leading-relaxed px-2">
          Официальный портал <span className="text-white font-bold tracking-wide">GeneralQw</span>. <br/>
          Здесь собраны все проекты, на которых я играю сам.
        </p>
      </div>
      {/* =============================== */}

      {/* Баннер Прямой Эфир */}
      <div 
        onClick={() => openLink('https://kick.com/generalqw77')} 
        className="bg-red-600 rounded-xl p-3 mb-6 flex items-center justify-between shadow-lg shadow-red-900/50 cursor-pointer active:scale-95 transition-transform"
      >
        <div className="flex items-center gap-2 font-bold uppercase tracking-wider">
          <span className="w-2.5 h-2.5 bg-white rounded-full animate-pulse"></span>
          Прямой эфир (Kick)
        </div>
        <span className="text-xs bg-black/30 px-2 py-1 rounded-md">Смотреть с VPN</span>
      </div>

      {/* Инфо-плашка про бонусы */}
      <div className="bg-purple-900/30 border border-purple-500/30 rounded-xl p-4 mb-6">
        <h2 className="text-yellow-400 font-bold mb-2">🔥 Велкам бонусы до 400% и 400FS</h2>
        <p className="text-sm text-slate-300 leading-relaxed">
          От меня дополнительно <b>5-10% кешбека</b> в конце месяца для моих рефов на всех проектах!
        </p>
      </div>

      {/* Заголовок списка */}
      <div className="mb-4 font-bold text-lg border-b border-white/10 pb-2">
        ТОП ПРОЕКТЫ
      </div>

      {/* СПИСОК КАЗИНО */}
      <div className="space-y-5 mb-10">
        {casinos.map((casino) => (
          <div 
            key={casino.id} 
            className={`relative rounded-2xl p-5 border transition-all ${
              casino.isHighlight 
                ? 'bg-gradient-to-b from-[#1a2235] to-[#0f172a] border-blue-500/50 shadow-[0_0_20px_rgba(59,130,246,0.15)]' 
                : 'bg-[#151b2b] border-white/5 shadow-md'
            }`}
          >
            {casino.isHighlight && (
              <div className="absolute -top-3 right-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-[11px] font-bold px-3 py-1 rounded-lg tracking-wider shadow-lg">
                ЭКСКЛЮЗИВ
              </div>
            )}

            <h3 className="text-2xl font-black mb-4 tracking-wide">{casino.name}</h3>

            {/* Промокоды */}
            <div className="flex gap-2 mb-5">
              {casino.promo && (
                <div 
                  onClick={() => copyPromo(casino.promo)}
                  className="flex-1 bg-black/40 border border-yellow-500/30 rounded-xl p-2.5 flex flex-col items-center justify-center cursor-pointer active:scale-95 transition-transform hover:bg-white/5"
                >
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest mb-1">Промокод</span>
                  <strong className="text-yellow-400 text-base tracking-widest">{casino.promo}</strong>
                </div>
              )}
              {casino.bonus && (
                <div className="flex-1 bg-black/40 border border-white/10 rounded-xl p-2.5 flex flex-col items-center justify-center">
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest mb-1">За регу</span>
                  <strong className="text-blue-400 text-base">{casino.bonus}</strong>
                </div>
              )}
            </div>

            {/* Плюсы проекта */}
            <ul className="space-y-2 mb-4">
              {casino.features.map((feat, idx) => (
                <li key={idx} className="flex items-start text-sm text-slate-300 leading-snug">
                  <span className="text-blue-400 mr-2 mt-0.5 text-sm">🐟</span> {feat}
                </li>
              ))}
            </ul>

            {casino.extraText && (
              <div className="text-center text-xs text-yellow-300 font-bold mb-4 bg-yellow-500/10 p-2 rounded-lg border border-yellow-500/20">
                {casino.extraText}
              </div>
            )}

            {/* Кнопка играть */}
            <button 
              onClick={() => openLink(casino.link)}
              className={`w-full font-bold py-3.5 rounded-xl transition-all duration-200 text-sm tracking-widest uppercase ${
                casino.isHighlight 
                  ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/50' 
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              Играть сейчас
            </button>
          </div>
        ))}
      </div>

      {/* ========================================= */}
      {/* БЛОК КЭШБЕКА */}
      {/* ========================================= */}
      
      <div className="bg-[#151b2b] border border-white/10 rounded-2xl p-5 mb-6 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <h2 className="text-xl font-black text-white mb-5 uppercase tracking-wide flex items-center">
          <span className="text-yellow-400 mr-2">💰</span> Как забрать кэшбек:
        </h2>

        <ol className="space-y-4 mb-6 relative z-10">
          <li className="flex gap-3 text-sm text-slate-200">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-white/10 flex items-center justify-center font-bold text-yellow-400">1</span>
            <span>Зарегистрируйся по моей рефке ‼️</span>
          </li>
          <li className="flex gap-3 text-sm text-slate-200">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-white/10 flex items-center justify-center font-bold text-yellow-400">2</span>
            <span>Вводи <b>Промокод</b> проекта, на котором будешь играть ✍️</span>
          </li>
          <li className="flex gap-3 text-sm text-slate-200">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-white/10 flex items-center justify-center font-bold text-yellow-400">3</span>
            <span>Пополни баланс и отыграй в слотах 🎰</span>
          </li>
        </ol>

        <div className="bg-black/40 border border-white/5 rounded-xl p-4 relative z-10">
          <p className="font-bold text-sm mb-3 text-white">После этого пиши мне в личку:</p>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="flex items-center gap-2"><span className="text-green-400">✅</span> Никнейм/ID + дату регистрации</li>
            <li className="flex items-center gap-2"><span className="text-green-400">✅</span> Видео, где видно депы и выводы</li>
            <li className="flex items-start gap-2"><span className="text-green-400">✅</span> <span>Реквизиты для кешбека:<br/><b className="text-emerald-400 text-sm">USDT (trc20/bep20)</b></span></li>
          </ul>
        </div>
      </div>

      {/* ========================================= */}
      {/* ФУТЕР И ПОДДЕРЖКА */}
      {/* ========================================= */}
      
      <div className="text-center text-xs text-slate-400 mb-6 px-2">
        Проекты проверенные временем. С админами на связи, если у вас какие-то проблемы - помогу решить.
      </div>

      <div className="space-y-3">
        <button 
          onClick={() => openLink('https://t.me/generalqw')}
          className="w-full bg-[#1e293b] border border-white/10 text-white font-medium py-3.5 rounded-xl hover:bg-white/10 transition flex items-center justify-center gap-2"
        >
          <span>💬</span> Есть вопросы? Пиши @generalqw
        </button>

        <button 
          onClick={() => openLink('https://t.me/generalqw77')}
          className="w-full bg-gradient-to-r from-blue-900 to-purple-900 border border-purple-500/30 text-white font-bold py-3.5 rounded-xl hover:brightness-110 transition flex items-center justify-center gap-2 tracking-wide"
        >
          <span>📺</span> Повторы стримов тут
        </button>
      </div>

    </div>
  );
}