import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Exchange() {
  const [fromCurrency, setFromCurrency] = useState('BTC');
  const [toCurrency, setToCurrency] = useState('RUB');
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');

  const currencies = [
    { symbol: 'BTC', name: 'Bitcoin', rate: 6200000 },
    { symbol: 'ETH', name: 'Ethereum', rate: 195000 },
    { symbol: 'USDT', name: 'Tether', rate: 100 },
    { symbol: 'RUB', name: 'Рубль', rate: 1 },
    { symbol: 'EUR', name: 'Euro', rate: 108 },
  ];

  const handleFromAmountChange = (value: string) => {
    setFromAmount(value);
    if (value) {
      const from = currencies.find(c => c.symbol === fromCurrency);
      const to = currencies.find(c => c.symbol === toCurrency);
      if (from && to) {
        const result = (parseFloat(value) * from.rate) / to.rate;
        setToAmount(result.toFixed(8));
      }
    } else {
      setToAmount('');
    }
  };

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
              <Link to="/exchange" className="text-[#AC9B78] font-medium text-sm">Обмен</Link>
              <Link to="/loans" className="text-white/60 hover:text-[#AC9B78] transition-colors text-sm">Кредиты</Link>
              <Link to="/deposits" className="text-white/60 hover:text-[#AC9B78] transition-colors text-sm">Вклады</Link>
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
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl font-light text-white mb-2 animate-fade-in-up">Обмен валют</h1>
          <p className="text-white/60 mb-12 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Мгновенный обмен по рыночным курсам
          </p>

          {/* Exchange Card */}
          <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A] border border-[#AC9B78]/30 rounded-3xl p-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            {/* From */}
            <div className="mb-6">
              <label className="text-white/60 text-sm mb-2 block">Отдаёте</label>
              <div className="flex items-center space-x-4">
                <input
                  type="number"
                  value={fromAmount}
                  onChange={(e) => handleFromAmountChange(e.target.value)}
                  placeholder="0.00"
                  className="flex-1 bg-[#0F0F0F] border border-[#424846]/30 rounded-xl px-6 py-4 text-white text-2xl focus:outline-none focus:border-[#AC9B78] transition-colors"
                />
                <select
                  value={fromCurrency}
                  onChange={(e) => setFromCurrency(e.target.value)}
                  className="bg-[#0F0F0F] border border-[#424846]/30 rounded-xl px-6 py-4 text-white font-medium focus:outline-none focus:border-[#AC9B78] transition-colors cursor-pointer"
                >
                  {currencies.map(c => (
                    <option key={c.symbol} value={c.symbol}>{c.symbol}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center -my-3 relative z-10">
              <button
                onClick={() => {
                  const temp = fromCurrency;
                  setFromCurrency(toCurrency);
                  setToCurrency(temp);
                  handleFromAmountChange(fromAmount);
                }}
                className="w-12 h-12 bg-[#AC9B78] rounded-xl flex items-center justify-center hover:bg-[#C4B594] transition-colors"
              >
                <span className="text-[#0A0A0A] text-xl">⇅</span>
              </button>
            </div>

            {/* To */}
            <div className="mb-8">
              <label className="text-white/60 text-sm mb-2 block">Получаете</label>
              <div className="flex items-center space-x-4">
                <input
                  type="text"
                  value={toAmount}
                  readOnly
                  placeholder="0.00"
                  className="flex-1 bg-[#0F0F0F] border border-[#424846]/30 rounded-xl px-6 py-4 text-white text-2xl focus:outline-none"
                />
                <select
                  value={toCurrency}
                  onChange={(e) => setToCurrency(e.target.value)}
                  className="bg-[#0F0F0F] border border-[#424846]/30 rounded-xl px-6 py-4 text-white font-medium focus:outline-none focus:border-[#AC9B78] transition-colors cursor-pointer"
                >
                  {currencies.map(c => (
                    <option key={c.symbol} value={c.symbol}>{c.symbol}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Exchange Info */}
            <div className="bg-[#0F0F0F] border border-[#424846]/30 rounded-xl p-4 mb-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-white/60">Курс</span>
                <span className="text-white">1 {fromCurrency} ≈ {((currencies.find(c => c.symbol === fromCurrency)?.rate || 1) / (currencies.find(c => c.symbol === toCurrency)?.rate || 1)).toFixed(2)} {toCurrency}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/60">Комиссия</span>
                <span className="text-green-400">0%</span>
              </div>
            </div>

            <button className="w-full bg-gradient-to-r from-[#AC9B78] to-[#C4B594] text-[#0A0A0A] py-4 rounded-xl font-semibold text-lg hover:shadow-lg hover:shadow-[#AC9B78]/30 transition-all">
              Обменять
            </button>
          </div>

          {/* Recent Exchanges */}
          <div className="mt-12 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <h2 className="text-xl font-light text-white mb-6">Последние обмены</h2>
            <div className="space-y-3">
              {[
                { from: 'BTC', to: 'RUB', amount: '0.05', time: '2 часа назад' },
                { from: 'ETH', to: 'USDT', amount: '5.0', time: 'Вчера' },
                { from: 'USDT', to: 'BTC', amount: '10,000', time: '3 дня назад' },
              ].map((ex, i) => (
                <div key={i} className="bg-[#0F0F0F] border border-[#424846]/30 rounded-xl p-4 flex justify-between items-center">
                  <div>
                    <p className="text-white font-medium">{ex.from} → {ex.to}</p>
                    <p className="text-white/60 text-sm">{ex.amount} {ex.from}</p>
                  </div>
                  <p className="text-white/40 text-sm">{ex.time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
