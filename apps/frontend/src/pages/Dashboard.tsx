import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [selectedAccount, setSelectedAccount] = useState<string | null>(null);
  const [showChart, setShowChart] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const notifications = [
    { id: 1, title: 'Пополнение счёта', message: 'Получено 0.05 BTC', time: '2 часа назад', unread: true },
    { id: 2, title: 'Курс изменился', message: 'BTC вырос на 5.2%', time: '5 часов назад', unread: true },
    { id: 3, title: 'Обмен выполнен', message: 'USDT → BTC успешно', time: 'Вчера', unread: false },
  ];

  const accounts = [
    { id: 'btc', name: 'Bitcoin', symbol: 'BTC', balance: '0.45821', rubValue: '2,845,000', change: '+5.2%', positive: true },
    { id: 'eth', name: 'Ethereum', symbol: 'ETH', balance: '12.5', rubValue: '2,437,500', change: '+3.8%', positive: true },
    { id: 'usdt', name: 'Tether', symbol: 'USDT', balance: '15,000', rubValue: '1,500,000', change: '0.0%', positive: true },
    { id: 'rub', name: 'Российский рубль', symbol: 'RUB', balance: '2,500,000', rubValue: '2,500,000', change: '0.0%', positive: true },
    { id: 'eur', name: 'Euro', symbol: 'EUR', balance: '10,000.00', rubValue: '1,080,000', change: '-0.5%', positive: false },
  ];

  const totalBalance = accounts.reduce((sum, acc) => sum + parseFloat(acc.rubValue.replace(/,/g, '')), 0);

  const recentTransactions = [
    { id: 1, type: 'Получено', asset: 'BTC', amount: '+0.05', rub: '+310,000 ₽', time: '2 часа назад', positive: true },
    { id: 2, type: 'Отправлено', asset: 'ETH', amount: '-2.5', rub: '-487,500 ₽', time: '5 часов назад', positive: false },
    { id: 3, type: 'Обмен', asset: 'USDT → BTC', amount: '0.02', rub: '124,000 ₽', time: 'Вчера', positive: true },
    { id: 4, type: 'Пополнение', asset: 'RUB', amount: '+500,000 ₽', rub: '+500,000 ₽', time: '2 дня назад', positive: true },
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
              <Link to="/dashboard" className="text-[#AC9B78] font-medium text-sm">Кошелёк</Link>
              <Link to="/exchange" className="text-white/60 hover:text-[#AC9B78] transition-colors text-sm">Обмен</Link>
              <Link to="/loans" className="text-white/60 hover:text-[#AC9B78] transition-colors text-sm">Кредиты</Link>
              <Link to="/deposits" className="text-white/60 hover:text-[#AC9B78] transition-colors text-sm">Вклады</Link>
            </nav>

            <div className="flex items-center space-x-3 md:space-x-4">
              <div className="relative">
                <button 
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative w-10 h-10 rounded-xl border border-[#AC9B78]/30 flex items-center justify-center hover:bg-[#AC9B78]/10 transition-colors group"
                >
                  <svg className="w-5 h-5 text-[#AC9B78] group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                  {notifications.filter(n => n.unread).length > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center font-bold">
                      {notifications.filter(n => n.unread).length}
                    </span>
                  )}
                </button>

                {/* Notifications Dropdown */}
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-[#1A1A1A] border border-[#AC9B78]/30 rounded-2xl shadow-2xl z-50 animate-fade-in-up">
                    <div className="p-4 border-b border-[#424846]/30">
                      <div className="flex justify-between items-center">
                        <h3 className="text-white font-medium">Уведомления</h3>
                        <button className="text-[#AC9B78] text-sm hover:text-[#C4B594]">
                          Прочитать все
                        </button>
                      </div>
                    </div>
                    
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.map((notif) => (
                        <div
                          key={notif.id}
                          className={`p-4 border-b border-[#424846]/30 hover:bg-[#0F0F0F] transition-colors cursor-pointer ${notif.unread ? 'bg-[#AC9B78]/5' : ''}`}
                        >
                          <div className="flex items-start justify-between mb-1">
                            <h4 className="text-white text-sm font-medium">{notif.title}</h4>
                            {notif.unread && (
                              <span className="w-2 h-2 bg-[#AC9B78] rounded-full"></span>
                            )}
                          </div>
                          <p className="text-white/60 text-sm mb-1">{notif.message}</p>
                          <p className="text-white/40 text-xs">{notif.time}</p>
                        </div>
                      ))}
                    </div>
                    
                    <div className="p-3 text-center border-t border-[#424846]/30">
                      <button className="text-[#AC9B78] text-sm hover:text-[#C4B594]">
                        Показать все уведомления
                      </button>
                    </div>
                  </div>
                )}
              </div>
              
              <button className="hidden md:flex w-10 h-10 rounded-xl bg-gradient-to-br from-[#AC9B78] to-[#68533A] items-center justify-center">
                <span className="text-[#0A0A0A] font-bold">U</span>
              </button>

              {/* Mobile Menu Button */}
              <button 
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="md:hidden w-10 h-10 rounded-xl border border-[#AC9B78]/30 flex items-center justify-center hover:bg-[#AC9B78]/10 transition-colors"
              >
                <svg className="w-6 h-6 text-[#AC9B78]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {showMobileMenu ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {showMobileMenu && (
            <div className="md:hidden border-t border-[#AC9B78]/20 animate-fade-in-up">
              <nav className="px-6 py-4 space-y-3">
                <Link to="/dashboard" className="block text-[#AC9B78] font-medium py-2">Кошелёк</Link>
                <Link to="/exchange" className="block text-white/60 hover:text-[#AC9B78] transition-colors py-2">Обмен</Link>
                <Link to="/loans" className="block text-white/60 hover:text-[#AC9B78] transition-colors py-2">Кредиты</Link>
                <Link to="/deposits" className="block text-white/60 hover:text-[#AC9B78] transition-colors py-2">Вклады</Link>
                <div className="pt-3 border-t border-[#AC9B78]/20">
                  <button className="w-full bg-gradient-to-r from-[#AC9B78] to-[#C4B594] text-[#0A0A0A] py-3 rounded-xl font-semibold">
                    Профиль
                  </button>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Total Balance Card */}
        <div className="mb-8 sm:mb-12 animate-fade-in-up">
          <div className="relative overflow-hidden bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A] border border-[#AC9B78]/30 rounded-3xl p-6 sm:p-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#AC9B78]/5 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <p className="text-white/60 text-sm mb-2">Общий баланс</p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-light text-white mb-6 sm:mb-8">
                {totalBalance.toLocaleString('ru-RU')} ₽
              </h1>
              
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                <button className="bg-gradient-to-r from-[#AC9B78] to-[#C4B594] text-[#0A0A0A] px-6 sm:px-8 py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-[#AC9B78]/30 transition-all">
                  Пополнить
                </button>
                <button className="border border-[#AC9B78] text-[#AC9B78] px-6 sm:px-8 py-3 rounded-xl font-semibold hover:bg-[#AC9B78]/10 transition-all">
                  Отправить
                </button>
                <button className="border border-[#AC9B78]/30 text-white/80 px-6 sm:px-8 py-3 rounded-xl font-semibold hover:border-[#AC9B78] transition-all">
                  Обменять
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Accounts List */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <h2 className="text-xl sm:text-2xl font-light text-white">Счета</h2>
              <button className="text-[#AC9B78] text-xs sm:text-sm font-medium hover:text-[#C4B594] transition-colors">
                + Добавить
              </button>
            </div>

            <div className="space-y-3">
              {accounts.map((account, index) => (
                <div
                  key={account.id}
                  onClick={() => {
                    setSelectedAccount(account.id);
                    setShowChart(true);
                  }}
                  className="group bg-[#0F0F0F] border border-[#424846]/30 hover:border-[#AC9B78]/50 rounded-2xl p-6 transition-all duration-300 cursor-pointer animate-fade-in-up"
                  style={{ animationDelay: `${0.1 + index * 0.1}s` }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#AC9B78]/20 to-[#68533A]/20 flex items-center justify-center border border-[#AC9B78]/30">
                        <span className="text-[#AC9B78] font-bold">{account.symbol.charAt(0)}</span>
                      </div>
                      <div>
                        <h3 className="text-white font-medium">{account.name}</h3>
                        <p className="text-white/60 text-sm">{account.balance} {account.symbol}</p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="text-white font-medium">{account.rubValue} ₽</p>
                      <p className={`text-sm ${account.positive ? 'text-green-400' : 'text-red-400'}`}>
                        {account.change}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="lg:block">
            <h2 className="text-xl sm:text-2xl font-light text-white mb-4 sm:mb-6">Последние операции</h2>
            
            <div className="space-y-3">
              {recentTransactions.map((tx, index) => (
                <div
                  key={tx.id}
                  className="bg-[#0F0F0F] border border-[#424846]/30 rounded-xl p-4 hover:border-[#AC9B78]/30 transition-colors animate-fade-in-up"
                  style={{ animationDelay: `${0.2 + index * 0.1}s` }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-white text-sm font-medium">{tx.type}</p>
                      <p className="text-white/60 text-xs">{tx.asset}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-medium ${tx.positive ? 'text-green-400' : 'text-red-400'}`}>
                        {tx.amount}
                      </p>
                      <p className="text-white/60 text-xs">{tx.rub}</p>
                    </div>
                  </div>
                  <p className="text-white/40 text-xs">{tx.time}</p>
                </div>
              ))}
            </div>

            <button className="w-full mt-4 text-[#AC9B78] text-sm font-medium py-3 border border-[#AC9B78]/30 rounded-xl hover:bg-[#AC9B78]/10 transition-all">
              Показать все
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-12">
          <div className="bg-[#0F0F0F] border border-[#424846]/30 rounded-2xl p-4 sm:p-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <p className="text-white/60 text-xs sm:text-sm mb-2">Активные кредиты</p>
            <p className="text-xl sm:text-2xl font-light text-white">0 ₽</p>
            <p className="text-white/40 text-xs mt-2">Нет активных кредитов</p>
          </div>
          
          <div className="bg-[#0F0F0F] border border-[#424846]/30 rounded-2xl p-4 sm:p-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <p className="text-white/60 text-xs sm:text-sm mb-2">Вклады</p>
            <p className="text-xl sm:text-2xl font-light text-white">0 ₽</p>
            <p className="text-white/40 text-xs mt-2">Начните зарабатывать</p>
          </div>
          
          <div className="bg-[#0F0F0F] border border-[#424846]/30 rounded-2xl p-4 sm:p-6 animate-fade-in-up sm:col-span-2 md:col-span-1" style={{ animationDelay: '0.3s' }}>
            <p className="text-white/60 text-xs sm:text-sm mb-2">Доход за месяц</p>
            <p className="text-xl sm:text-2xl font-light text-green-400">+0 ₽</p>
            <p className="text-white/40 text-xs mt-2">0% изменение</p>
          </div>
        </div>
      </div>

      {/* Chart Modal */}
      {showChart && selectedAccount && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6 animate-fade-in"
          onClick={() => setShowChart(false)}
        >
          <div 
            className="bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A] border border-[#AC9B78]/30 rounded-3xl p-6 sm:p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-6 sm:mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-light text-white mb-2">
                  {accounts.find(a => a.id === selectedAccount)?.name}
                </h2>
                <p className="text-sm sm:text-base text-white/60">
                  {accounts.find(a => a.id === selectedAccount)?.balance} {accounts.find(a => a.id === selectedAccount)?.symbol}
                </p>
              </div>
              <button 
                onClick={() => setShowChart(false)}
                className="w-10 h-10 rounded-xl border border-[#AC9B78]/30 flex items-center justify-center hover:bg-[#AC9B78]/10 transition-colors flex-shrink-0"
              >
                <span className="text-white text-xl">×</span>
              </button>
            </div>

            {/* Chart */}
            <div className="bg-[#0F0F0F] rounded-2xl p-6 mb-6">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <p className="text-white/60 text-sm mb-1">Текущая стоимость</p>
                  <p className="text-3xl font-light text-white">
                    {accounts.find(a => a.id === selectedAccount)?.rubValue} ₽
                  </p>
                </div>
                <div className="flex space-x-2">
                  <button className="px-4 py-2 rounded-lg bg-[#AC9B78]/20 text-[#AC9B78] text-sm font-medium">1Д</button>
                  <button className="px-4 py-2 rounded-lg text-white/60 hover:bg-[#AC9B78]/10 text-sm">1Н</button>
                  <button className="px-4 py-2 rounded-lg text-white/60 hover:bg-[#AC9B78]/10 text-sm">1М</button>
                  <button className="px-4 py-2 rounded-lg text-white/60 hover:bg-[#AC9B78]/10 text-sm">1Г</button>
                </div>
              </div>

              {/* Simple Chart */}
              <div className="relative h-64">
                <svg className="w-full h-full" viewBox="0 0 800 200" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#AC9B78" stopOpacity="0.3"/>
                      <stop offset="100%" stopColor="#AC9B78" stopOpacity="0"/>
                    </linearGradient>
                  </defs>
                  
                  {/* Area */}
                  <path
                    d="M 0 150 L 100 120 L 200 140 L 300 100 L 400 110 L 500 80 L 600 90 L 700 60 L 800 70 L 800 200 L 0 200 Z"
                    fill="url(#chartGradient)"
                  />
                  
                  {/* Line */}
                  <path
                    d="M 0 150 L 100 120 L 200 140 L 300 100 L 400 110 L 500 80 L 600 90 L 700 60 L 800 70"
                    stroke="#AC9B78"
                    strokeWidth="2"
                    fill="none"
                  />
                  
                  {/* Points */}
                  {[0, 100, 200, 300, 400, 500, 600, 700, 800].map((x, i) => {
                    const y = [150, 120, 140, 100, 110, 80, 90, 60, 70][i];
                    return (
                      <circle
                        key={i}
                        cx={x}
                        cy={y}
                        r="4"
                        fill="#AC9B78"
                        className="hover:r-6 transition-all"
                      />
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              <div className="bg-[#0F0F0F] rounded-xl p-4">
                <p className="text-white/60 text-xs sm:text-sm mb-1">Изменение за 24ч</p>
                <p className={`text-lg sm:text-xl font-medium ${accounts.find(a => a.id === selectedAccount)?.positive ? 'text-green-400' : 'text-red-400'}`}>
                  {accounts.find(a => a.id === selectedAccount)?.change}
                </p>
              </div>
              <div className="bg-[#0F0F0F] rounded-xl p-4">
                <p className="text-white/60 text-xs sm:text-sm mb-1">Максимум</p>
                <p className="text-lg sm:text-xl font-medium text-white">
                  {(parseFloat(accounts.find(a => a.id === selectedAccount)?.rubValue.replace(/,/g, '') || '0') * 1.15).toLocaleString('ru-RU')} ₽
                </p>
              </div>
              <div className="bg-[#0F0F0F] rounded-xl p-4">
                <p className="text-white/60 text-xs sm:text-sm mb-1">Минимум</p>
                <p className="text-lg sm:text-xl font-medium text-white">
                  {(parseFloat(accounts.find(a => a.id === selectedAccount)?.rubValue.replace(/,/g, '') || '0') * 0.85).toLocaleString('ru-RU')} ₽
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6">
              <button className="flex-1 bg-gradient-to-r from-[#AC9B78] to-[#C4B594] text-[#0A0A0A] py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-[#AC9B78]/30 transition-all">
                Пополнить
              </button>
              <button className="flex-1 border border-[#AC9B78] text-[#AC9B78] py-3 rounded-xl font-semibold hover:bg-[#AC9B78]/10 transition-all">
                Отправить
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
