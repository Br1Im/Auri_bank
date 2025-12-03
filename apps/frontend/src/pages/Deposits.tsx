import { Link } from 'react-router-dom';

export default function Deposits() {
  const depositPlans = [
    { currency: 'RUB', rate: '18%', minAmount: '10,000', term: '3 месяца', color: 'from-blue-500/20 to-blue-600/20' },
    { currency: 'USDT', rate: '24%', minAmount: '1,000', term: '6 месяцев', color: 'from-green-500/20 to-green-600/20' },
    { currency: 'BTC', rate: '15%', minAmount: '0.01', term: '12 месяцев', color: 'from-orange-500/20 to-orange-600/20' },
    { currency: 'ETH', rate: '20%', minAmount: '0.5', term: '12 месяцев', color: 'from-purple-500/20 to-purple-600/20' },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Header */}
      <header className="border-b border-[#AC9B78]/20 bg-[#0A0A0A]/95 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-[#0A0A0A] border-2 border-[#AC9B78] rounded-xl flex items-center justify-center">
                <span className="gold-shimmer font-bold text-lg">A</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-[#AC9B78] to-[#C4B594] bg-clip-text text-transparent">
                Auri
              </span>
            </Link>

            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/dashboard" className="text-white/60 hover:text-[#AC9B78] transition-colors text-sm">Кошелёк</Link>
              <Link to="/exchange" className="text-white/60 hover:text-[#AC9B78] transition-colors text-sm">Обмен</Link>
              <Link to="/loans" className="text-white/60 hover:text-[#AC9B78] transition-colors text-sm">Кредиты</Link>
              <Link to="/deposits" className="text-[#AC9B78] font-medium text-sm">Вклады</Link>
            </nav>

            <div className="flex items-center space-x-4">
              <button className="w-10 h-10 rounded-xl border border-[#AC9B78]/30 flex items-center justify-center hover:bg-[#AC9B78]/10 transition-colors group">
                <svg className="w-5 h-5 text-[#AC9B78] group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
              <button className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#AC9B78] to-[#68533A] flex items-center justify-center">
                <span className="text-[#0A0A0A] font-bold">U</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-light text-white mb-2 animate-fade-in-up">Вклады</h1>
          <p className="text-white/60 mb-12 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Размещайте средства под проценты и получайте пассивный доход
          </p>

          {/* Deposit Plans */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {depositPlans.map((plan, i) => (
              <div
                key={i}
                className={`bg-gradient-to-br ${plan.color} border border-[#AC9B78]/30 rounded-3xl p-8 animate-fade-in-up hover:border-[#AC9B78]/50 transition-all`}
                style={{ animationDelay: `${0.2 + i * 0.1}s` }}
              >
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-3xl font-light text-white mb-2">{plan.currency}</h3>
                    <p className="text-white/60">Вклад на {plan.term}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-4xl font-light text-[#AC9B78]">{plan.rate}</p>
                    <p className="text-white/60 text-sm">годовых</p>
                  </div>
                </div>

                <div className="bg-[#0A0A0A]/50 rounded-xl p-4 mb-6">
                  <div className="flex justify-between mb-2">
                    <span className="text-white/60 text-sm">Минимальная сумма</span>
                    <span className="text-white font-medium">{plan.minAmount} {plan.currency}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60 text-sm">Срок</span>
                    <span className="text-white font-medium">{plan.term}</span>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-[#AC9B78] to-[#C4B594] text-[#0A0A0A] py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-[#AC9B78]/30 transition-all">
                  Открыть вклад
                </button>
              </div>
            ))}
          </div>

          {/* Calculator */}
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A] border border-[#AC9B78]/30 rounded-3xl p-8 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <h2 className="text-2xl font-light text-white mb-6">Калькулятор дохода</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="text-white/60 text-sm mb-2 block">Валюта</label>
                  <select className="w-full bg-[#0F0F0F] border border-[#424846]/30 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-[#AC9B78] transition-colors">
                    <option>RUB - 18% годовых</option>
                    <option>USDT - 24% годовых</option>
                    <option>BTC - 15% годовых</option>
                    <option>ETH - 20% годовых</option>
                  </select>
                </div>

                <div>
                  <label className="text-white/60 text-sm mb-2 block">Сумма вклада</label>
                  <input
                    type="number"
                    placeholder="0.00"
                    className="w-full bg-[#0F0F0F] border border-[#424846]/30 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-[#AC9B78] transition-colors"
                  />
                </div>

                <div>
                  <label className="text-white/60 text-sm mb-2 block">Срок</label>
                  <select className="w-full bg-[#0F0F0F] border border-[#424846]/30 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-[#AC9B78] transition-colors">
                    <option>3 месяца</option>
                    <option>6 месяцев</option>
                    <option>12 месяцев</option>
                  </select>
                </div>

                <div className="bg-[#0F0F0F] border border-[#424846]/30 rounded-xl p-6">
                  <div className="flex justify-between mb-4">
                    <span className="text-white/60">Доход за период</span>
                    <span className="text-green-400 font-medium text-xl">0 ₽</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Итого к получению</span>
                    <span className="text-white font-medium text-xl">0 ₽</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Info & Active Deposits */}
            <div className="space-y-6">
              <div className="bg-[#0F0F0F] border border-[#AC9B78]/30 rounded-2xl p-6 animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
                <h3 className="text-lg text-white font-medium mb-4">Преимущества</h3>
                <ul className="space-y-3 text-white/80 text-sm">
                  <li className="flex items-start">
                    <span className="text-[#AC9B78] mr-2">✓</span>
                    <span>Гарантированная доходность</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#AC9B78] mr-2">✓</span>
                    <span>Ежедневное начисление процентов</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#AC9B78] mr-2">✓</span>
                    <span>Автоматическая пролонгация</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#AC9B78] mr-2">✓</span>
                    <span>Досрочное закрытие без штрафов</span>
                  </li>
                </ul>
              </div>

              <div className="bg-[#0F0F0F] border border-[#424846]/30 rounded-2xl p-6 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
                <h3 className="text-lg text-white font-medium mb-4">Активные вклады</h3>
                <p className="text-white/60 text-center py-8">У вас пока нет активных вкладов</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
