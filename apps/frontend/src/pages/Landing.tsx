import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Header */}
      <header className="fixed top-0 w-full bg-[#0A0A0A]/95 backdrop-blur-xl z-50 border-b border-[#AC9B78]/20">
        <nav className="container mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 bg-[#0A0A0A] border-2 border-[#AC9B78] rounded-xl flex items-center justify-center">
              <span className="gold-shimmer font-bold text-xl">A</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-[#AC9B78] to-[#C4B594] bg-clip-text text-transparent">
              Auri
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-10">
            <a href="#features" className="text-[#C4B594] hover:text-[#AC9B78] transition-colors text-sm font-medium tracking-wide">
              Возможности
            </a>
            <a href="#how-it-works" className="text-[#C4B594] hover:text-[#AC9B78] transition-colors text-sm font-medium tracking-wide">
              Как это работает
            </a>
            <a href="#security" className="text-[#C4B594] hover:text-[#AC9B78] transition-colors text-sm font-medium tracking-wide">
              Безопасность
            </a>
          </div>

          <div className="flex items-center">
            <Link 
              to="/dashboard" 
              className="bg-gradient-to-r from-[#AC9B78] to-[#C4B594] text-[#0A0A0A] px-7 py-2.5 rounded-xl hover:shadow-lg hover:shadow-[#AC9B78]/30 transition-all duration-300 font-semibold text-sm"
            >
              Начать
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative pt-40 pb-32 px-6 overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#AC9B78]/5 via-transparent to-transparent"></div>
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-[#AC9B78]/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-40 right-1/4 w-80 h-80 bg-[#68533A]/10 rounded-full blur-3xl animate-float-reverse"></div>
        
        <div className="container mx-auto text-center max-w-5xl relative z-10">
          <div className="inline-block mb-6 px-4 py-2 bg-[#AC9B78]/10 border border-[#AC9B78]/30 rounded-full">
            <span className="text-[#AC9B78] text-sm font-medium">Новое поколение банкинга</span>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold mb-8 leading-tight">
            <span className="bg-gradient-to-r from-[#AC9B78] via-[#C4B594] to-[#AC9B78] bg-clip-text text-transparent animate-glow-pulse">
              Гибридный банк
            </span>
            <br />
            <span className="text-white">будущего</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/80 mb-12 leading-relaxed max-w-3xl mx-auto">
            Управляйте фиатом и криптовалютой в одном месте. 
            Займы, вклады, обмен — всё под вашим контролем.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <Link 
              to="/register" 
              className="group relative bg-gradient-to-r from-[#AC9B78] to-[#C4B594] text-[#0A0A0A] px-10 py-5 rounded-xl text-lg font-semibold hover:shadow-2xl hover:shadow-[#AC9B78]/40 transition-all duration-300 w-full sm:w-auto overflow-hidden"
            >
              <span className="relative z-10">Открыть счёт</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#C4B594] to-[#AC9B78] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
            <a 
              href="#features" 
              className="border-2 border-[#AC9B78] text-[#AC9B78] px-10 py-5 rounded-xl text-lg font-semibold hover:bg-[#AC9B78]/10 transition-all duration-300 w-full sm:w-auto backdrop-blur-sm"
            >
              Узнать больше
            </a>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-20 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-[#AC9B78] mb-2">10K+</div>
              <div className="text-white/80 text-sm">Пользователей</div>
            </div>
            <div className="text-center border-x border-[#424846]">
              <div className="text-4xl font-bold text-[#AC9B78] mb-2">$50M+</div>
              <div className="text-white/80 text-sm">Под управлением</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#AC9B78] mb-2">24/7</div>
              <div className="text-white/80 text-sm">Поддержка</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 relative bg-[#0A0A0A]">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-24">
              <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
                Полный контроль над финансами
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-[#AC9B78] to-transparent"></div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-16">
              <FeatureCard
                title="Мультивалютные счета"
                description="Храните фиатные и криптовалюты в одном месте. USD, EUR, RUB, BTC, ETH, USDT — без ограничений и скрытых комиссий."
              />
              <FeatureCard
                title="Мгновенный обмен"
                description="Конвертируйте валюты по рыночным курсам в режиме реального времени. Прозрачные условия и минимальные спреды."
              />
              <FeatureCard
                title="Крипто-займы"
                description="Получайте займы под залог криптовалюты без продажи активов. Гибкие условия и автоматическое управление залогом."
              />
              <FeatureCard
                title="Доходные вклады"
                description="Размещайте средства под проценты. До 12% годовых на фиатные депозиты и конкурентные ставки на криптовалюты."
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-32 bg-[#0F0F0F] border-y border-[#AC9B78]/10">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-20 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-light text-white mb-6">
                  Начните за минуты
                </h2>
                <p className="text-lg text-white/80 leading-relaxed">
                  Простая регистрация, интуитивный интерфейс и мгновенный доступ ко всем функциям. 
                  Никаких сложных процедур — только то, что действительно важно.
                </p>
              </div>
              
              <div className="space-y-8">
                <Step
                  number="01"
                  title="Регистрация"
                  description="Email, пароль и базовая верификация — готово за 2 минуты"
                />
                <Step
                  number="02"
                  title="Создание счетов"
                  description="Выберите валюты для хранения и начните управлять активами"
                />
                <Step
                  number="03"
                  title="Пополнение"
                  description="Банковский перевод, карта или криптовалютный кошелёк"
                />
                <Step
                  number="04"
                  title="Управление"
                  description="Полный доступ к обмену, займам и вкладам"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="py-32 bg-[#0A0A0A]">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-20 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-light text-white mb-6">
                  Безопасность банковского уровня
                </h2>
                <p className="text-lg text-white/80 leading-relaxed mb-8">
                  Ваши средства защищены многоуровневой системой безопасности. 
                  Мы используем те же стандарты, что и крупнейшие финансовые институты.
                </p>
                <div className="flex items-center space-x-4 text-sm text-white/60">
                  <span>SOC 2 Type II</span>
                  <span>•</span>
                  <span>ISO 27001</span>
                  <span>•</span>
                  <span>PCI DSS</span>
                </div>
              </div>
              
              <div className="space-y-6">
                <SecurityFeature
                  title="Двухфакторная аутентификация"
                  description="Обязательная 2FA для всех критических операций и входа в систему"
                />
                <SecurityFeature
                  title="Шифрование AES-256"
                  description="Военный стандарт шифрования для хранения и передачи данных"
                />
                <SecurityFeature
                  title="Холодное хранение криптовалют"
                  description="95% активов в офлайн-кошельках, недоступных для внешних атак"
                />
                <SecurityFeature
                  title="Круглосуточный мониторинг"
                  description="AI-система анализирует транзакции и предотвращает мошенничество"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-[#0F0F0F] border-t border-[#AC9B78]/10">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-light text-white mb-6">
              Откройте счёт сегодня
            </h2>
            <p className="text-lg text-white/80 mb-12 max-w-2xl mx-auto">
              Присоединяйтесь к тысячам пользователей, которые уже управляют своими финансами с Auri
            </p>
            <Link 
              to="/dashboard" 
              className="inline-block bg-gradient-to-r from-[#AC9B78] to-[#C4B594] text-[#0A0A0A] px-12 py-5 rounded-xl text-lg font-semibold hover:shadow-2xl hover:shadow-[#AC9B78]/30 transition-all duration-300"
            >
              Начать бесплатно
            </Link>
            
            <div className="mt-12 flex items-center justify-center space-x-8 text-sm text-white/60">
              <span>Без комиссий за регистрацию</span>
              <span>•</span>
              <span>Поддержка 24/7</span>
              <span>•</span>
              <span>Готово за 2 минуты</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A0A0A] border-t border-[#424846]/30 py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-[#AC9B78] to-[#68533A] rounded-xl flex items-center justify-center">
                  <span className="text-[#0A0A0A] font-bold text-lg">A</span>
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-[#AC9B78] to-[#C4B594] bg-clip-text text-transparent">
                  Auri
                </span>
              </div>
              <p className="text-white/60 text-sm leading-relaxed">
                Гибридный крипто-фиатный банк нового поколения. Свобода, безопасность, инновации.
              </p>
            </div>
            
            <div>
              <h3 className="font-bold mb-5 text-[#AC9B78] text-sm uppercase tracking-wider">Продукт</h3>
              <ul className="space-y-3">
                <li><a href="#features" className="text-white/60 hover:text-[#AC9B78] transition-colors text-sm">Возможности</a></li>
                <li><a href="#security" className="text-white/60 hover:text-[#AC9B78] transition-colors text-sm">Безопасность</a></li>
                <li><a href="#" className="text-white/60 hover:text-[#AC9B78] transition-colors text-sm">Тарифы</a></li>
                <li><a href="#" className="text-white/60 hover:text-[#AC9B78] transition-colors text-sm">API</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold mb-5 text-[#AC9B78] text-sm uppercase tracking-wider">Компания</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-white/60 hover:text-[#AC9B78] transition-colors text-sm">О нас</a></li>
                <li><a href="#" className="text-white/60 hover:text-[#AC9B78] transition-colors text-sm">Блог</a></li>
                <li><a href="#" className="text-white/60 hover:text-[#AC9B78] transition-colors text-sm">Карьера</a></li>
                <li><a href="#" className="text-white/60 hover:text-[#AC9B78] transition-colors text-sm">Пресса</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold mb-5 text-[#AC9B78] text-sm uppercase tracking-wider">Поддержка</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-white/60 hover:text-[#AC9B78] transition-colors text-sm">Центр помощи</a></li>
                <li><a href="#" className="text-white/60 hover:text-[#AC9B78] transition-colors text-sm">Контакты</a></li>
                <li><a href="#" className="text-white/60 hover:text-[#AC9B78] transition-colors text-sm">Документация</a></li>
                <li><a href="#" className="text-white/60 hover:text-[#AC9B78] transition-colors text-sm">Статус системы</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-[#424846]/30 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-white/50 text-sm">&copy; 2024 Auri. Все права защищены.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-white/50 hover:text-[#AC9B78] transition-colors text-sm">Условия использования</a>
              <a href="#" className="text-white/50 hover:text-[#AC9B78] transition-colors text-sm">Конфиденциальность</a>
              <a href="#" className="text-white/50 hover:text-[#AC9B78] transition-colors text-sm">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="group">
      <div className="mb-4 w-12 h-1 bg-gradient-to-r from-[#AC9B78] to-transparent group-hover:w-20 transition-all duration-300"></div>
      <h3 className="text-2xl font-light text-white mb-4">{title}</h3>
      <p className="text-white/80 leading-relaxed">{description}</p>
    </div>
  );
}

function Step({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="flex items-start space-x-6 group">
      <div className="flex-shrink-0">
        <span className="text-5xl font-light text-[#AC9B78]/30 group-hover:text-[#AC9B78] transition-colors duration-300">
          {number}
        </span>
      </div>
      <div className="flex-1 pt-2">
        <h3 className="text-xl font-light text-white mb-2">{title}</h3>
        <p className="text-white/80 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

function SecurityFeature({ title, description }: { title: string; description: string }) {
  return (
    <div className="border-l-2 border-[#AC9B78]/30 pl-6 py-4 hover:border-[#AC9B78] transition-colors duration-300">
      <h3 className="text-lg font-light text-white mb-2">{title}</h3>
      <p className="text-white/80 text-sm leading-relaxed">{description}</p>
    </div>
  );
}
