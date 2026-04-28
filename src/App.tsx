import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Book, Calendar, Sparkles, Search, ChevronRight, Menu, X, ArrowLeft, Send } from 'lucide-react';
import { BUKVITSA_DATA } from './data/bukvitsaData';
import { BukvitsaLetter, View } from './types';

const GOLD = '#D4AF37';
const BLUE = '#1E3A8A';
const SKY_BLUE = '#0EA5E9';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('daily');
  const [selectedLetter, setSelectedLetter] = useState<BukvitsaLetter | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Daily Letter Calculation (Cycles every 49 days)
  const dailyLetter = useMemo(() => {
    const today = new Date();
    const start = new Date(today.getFullYear(), 0, 0);
    const diff = today.getTime() - start.getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    return BUKVITSA_DATA[dayOfYear % 49];
  }, []);

  // Birth Letter Calculation
  const birthLetter = useMemo(() => {
    if (!birthDate) return null;
    const sum = birthDate.replace(/[^0-9]/g, '').split('').reduce((a, b) => a + parseInt(b), 0);
    return BUKVITSA_DATA[(sum - 1) % 49];
  }, [birthDate]);

  const filteredLetters = useMemo(() => {
    return BUKVITSA_DATA.filter(l =>
      l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.symbol.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handleLetterSelect = (letter: BukvitsaLetter) => {
    setSelectedLetter(letter);
    setCurrentView('letter-detail');
    setIsSidebarOpen(false);
  };

  const NavItem = ({ view, icon: Icon, label }: { view: View; icon: any; label: string }) => (
    <button
      onClick={() => { setCurrentView(view); setSelectedLetter(null); setIsSidebarOpen(false); }}
      className={`flex items-center gap-3 px-6 py-4 w-full transition-all duration-300 border-l-4 ${currentView === view ? 'border-noble-gold bg-white text-noble-blue font-bold shadow-sm' : 'border-transparent text-gray-500 hover:bg-white/50'}`}
    >
      <Icon size={18} className={currentView === view ? 'text-noble-gold' : 'text-gray-400'} />
      <span className="font-sans text-xs uppercase tracking-widest font-semibold">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-noble-bg text-noble-blue font-serif selection:bg-noble-gold/20 selection:text-noble-muted-gold">
      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-noble-gold/30 z-50 flex items-center justify-between px-4">
        <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-noble-gold"><Menu size={24} /></button>
        <div className="flex items-center gap-2">
            <div className="w-6 h-6 border border-noble-gold rotate-45 flex items-center justify-center">
              <span className="-rotate-45 font-bold text-[10px] text-noble-gold">Б</span>
            </div>
            <h1 className="font-serif text-sm font-bold tracking-widest text-noble-dark-blue uppercase">Светоч</h1>
        </div>
        <div className="w-10"></div>
      </header>

      {/* Sidebar Navigation */}
      <aside className={`fixed inset-y-0 left-0 w-80 bg-[#F9F7F2] border-r border-noble-gold transform transition-transform duration-300 ease-in-out z-[100] lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}`}>
        <div className="p-8 border-b border-noble-gold mb-6 flex justify-between items-center bg-white">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 border-2 border-noble-gold rotate-45 flex items-center justify-center">
              <span className="-rotate-45 font-bold text-sm text-noble-gold">Б</span>
            </div>
            <div>
              <h1 className="text-lg font-serif font-bold text-noble-dark-blue tracking-widest uppercase leading-none">СВЕТОЧ</h1>
              <p className="text-[9px] font-sans text-noble-muted-gold tracking-[0.2em] uppercase mt-1">Душа Буквицы</p>
            </div>
          </div>
          <button className="lg:hidden text-gray-400" onClick={() => setIsSidebarOpen(false)}><X size={20} /></button>
        </div>

        <nav className="flex flex-col gap-1 px-4">
          <NavItem view="daily" icon={Calendar} label="Буквица дня" />
          <NavItem view="birth" icon={Sparkles} label="Буквица по дате" />
          <NavItem view="reference" icon={Book} label="Справочник" />
        </nav>

        {currentView === 'reference' && (
          <div className="p-6 mt-4">
            <h2 className="text-[10px] uppercase tracking-[0.2em] mb-4 text-noble-muted-gold font-bold border-b border-noble-gold/30 pb-2">Матрица 7x7</h2>
            <div className="grid grid-cols-7 gap-1 custom-scrollbar max-h-[300px] overflow-y-auto pr-1">
              {BUKVITSA_DATA.map((letter) => (
                <button
                  key={letter.id}
                  onClick={() => handleLetterSelect(letter)}
                  className={`aspect-square border border-noble-gold/30 flex items-center justify-center text-[10px] font-bold transition-all hover:bg-sky-50 ${selectedLetter?.id === letter.id ? 'bg-noble-blue text-white border-noble-gold' : 'bg-white text-noble-blue'}`}
                >
                  {letter.symbol}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="absolute bottom-10 left-6 right-6 p-5 bg-white border border-noble-gold rounded-sm shadow-sm">
          <p className="text-[11px] italic text-sky-700 leading-relaxed">
            «Буквица — это не просто алфавит, а зашифрованные образы мироздания.»
          </p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className={`transition-all duration-300 pt-16 lg:pt-0 lg:ml-80 min-h-screen relative flex flex-col`}>
        <div className="flex-1 flex flex-col max-w-5xl mx-auto w-full px-6 py-12 lg:py-16">
          <AnimatePresence mode="wait">
            {currentView === 'daily' && (
              <motion.div
                key="daily"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col items-center justify-center"
              >
                <div className="relative mb-12 group">
                  <div className="absolute -inset-10 border border-noble-gold opacity-20 rounded-full animate-pulse group-hover:opacity-40 transition-opacity"></div>
                  <div className="w-56 h-56 lg:w-64 lg:h-64 border-4 border-noble-gold flex items-center justify-center bg-white shadow-2xl rounded-sm transition-transform group-hover:scale-[1.02]">
                    <span className="text-[140px] lg:text-[160px] leading-none text-noble-dark-blue font-bold drop-shadow-md">{dailyLetter.symbol}</span>
                  </div>
                </div>

                <div className="text-center max-w-2xl space-y-6">
                  <div className="space-y-2">
                    <span className="text-xs uppercase tracking-[0.4em] text-noble-muted-gold font-semibold font-sans">Буквица сегодняшнего дня</span>
                    <h2 className="text-5xl lg:text-6xl font-serif font-bold text-noble-blue underline decoration-noble-gold decoration-2 underline-offset-8 uppercase">{dailyLetter.name} ({dailyLetter.symbol})</h2>
                  </div>
                  
                  <p className="text-sky-800 italic text-xl leading-relaxed font-light">
                    {dailyLetter.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-10">
                    {/* Practice Card */}
                    <div className="bg-white border border-noble-gold p-8 shadow-lg text-left transition-transform hover:scale-[1.02]">
                      <div className="w-10 h-10 bg-sky-50 rounded-full flex items-center justify-center mb-4 border border-sky-100">
                        <Sparkles size={20} className="text-sky-600" />
                      </div>
                      <h4 className="text-xs font-bold font-sans uppercase tracking-[0.2em] text-noble-dark-blue mb-3">Практика дня</h4>
                      <p className="text-sm text-slate-600 leading-relaxed italic font-serif">
                        {dailyLetter.practice}
                      </p>
                    </div>
                    
                    {/* Reflection Card */}
                    <div className="bg-noble-blue border border-noble-gold p-8 shadow-lg text-left">
                      <div className="w-10 h-10 bg-noble-gold rounded-full flex items-center justify-center mb-4">
                        <span className="text-white font-bold text-lg font-sans">?</span>
                      </div>
                      <h4 className="text-xs font-bold font-sans uppercase tracking-[0.2em] text-white mb-3">Вопрос рефлексии</h4>
                      <p className="text-sm text-sky-100 leading-relaxed font-serif">
                        {selectedLetter?.reflection || dailyLetter.reflection}
                      </p>
                    </div>
                  </div>

                  <button 
                    onClick={() => handleLetterSelect(dailyLetter)}
                    className="mt-8 text-xs font-bold text-noble-gold uppercase tracking-[0.3em] hover:text-noble-muted-gold transition-all border-b border-noble-gold pb-1"
                  >
                    Подробнее об образе
                  </button>
                </div>
              </motion.div>
            )}

            {currentView === 'birth' && (
              <motion.div
                key="birth"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="max-w-xl mx-auto w-full pt-10"
              >
                <div className="text-center space-y-4 mb-12">
                  <span className="text-noble-muted-gold font-sans text-xs tracking-[0.3em] uppercase font-bold">Твой путь по рождению</span>
                  <h2 className="text-4xl font-serif font-bold text-noble-blue underline decoration-noble-gold decoration-2 underline-offset-8 uppercase">Буквица судьбы</h2>
                </div>

                <div className="space-y-8 bg-[#F3F0E9]/30 p-10 rounded-sm border border-noble-gold/20">
                  <div className="space-y-4">
                    <label className="block text-[10px] font-bold text-noble-muted-gold uppercase tracking-[0.2em]">Выберите дату рождения</label>
                    <input
                      type="date"
                      value={birthDate}
                      onChange={(e) => setBirthDate(e.target.value)}
                      className="w-full px-6 py-4 bg-white rounded-none border border-noble-gold focus:ring-0 outline-none transition-all text-noble-blue font-serif text-lg"
                    />
                  </div>

                  {birthLetter && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-white p-10 border-2 border-noble-gold shadow-2xl flex flex-col items-center gap-6"
                    >
                      <div className="w-36 h-36 border-2 border-noble-gold flex items-center justify-center text-8xl font-serif text-noble-dark-blue">
                        {birthLetter.symbol}
                      </div>
                      <div className="text-center space-y-4">
                        <h3 className="text-3xl font-serif font-bold text-noble-blue uppercase">{birthLetter.name}</h3>
                        <p className="text-sky-800 italic leading-relaxed text-lg">
                          Ваш образ проявлен через буквицу <strong>{birthLetter.name}</strong>. Она определяет ваш изначальный импульс и точку опоры.
                        </p>
                      </div>
                      <button
                        onClick={() => handleLetterSelect(birthLetter)}
                        className="w-full py-4 bg-noble-blue text-white text-xs font-bold uppercase tracking-[0.3em] hover:bg-noble-dark-blue transition-colors rounded-none"
                      >
                        Раскрыть мудрость
                      </button>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}

            {currentView === 'reference' && (
              <motion.div
                key="reference"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-12 w-full"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-noble-gold/30 pb-10">
                  <div className="space-y-2">
                    <span className="text-noble-muted-gold font-sans text-xs tracking-[0.3em] uppercase font-bold text-center md:text-left">Древлесловенский Исток</span>
                    <h2 className="text-4xl font-serif font-bold text-noble-blue uppercase">Учебник-справочник</h2>
                  </div>

                  <div className="relative w-full max-w-xs">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-noble-gold" size={18} />
                    <input
                      type="text"
                      placeholder="Искать в матрице..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-12 pr-6 py-3 bg-white border border-noble-gold rounded-none outline-none transition-all text-noble-blue text-sm font-sans"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                  {filteredLetters.map((letter) => (
                    <motion.button
                      key={letter.id}
                      whileHover={{ y: -4 }}
                      onClick={() => handleLetterSelect(letter)}
                      className="bg-white p-8 border border-noble-gold shadow-sm hover:shadow-xl hover:shadow-noble-gold/10 transition-all flex flex-col items-center gap-4 group"
                    >
                      <span className="text-6xl font-serif text-noble-blue group-hover:text-noble-gold transition-colors">{letter.symbol}</span>
                      <div className="h-px w-8 bg-noble-gold/30"></div>
                      <span className="text-[10px] font-bold font-sans text-noble-muted-gold uppercase tracking-[0.2em]">{letter.name}</span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {currentView === 'letter-detail' && selectedLetter && (
              <motion.div
                key="detail"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-10"
              >
                <button
                  onClick={() => setCurrentView('reference')}
                  className="flex items-center gap-2 text-noble-gold text-xs font-bold uppercase tracking-widest hover:gap-4 transition-all"
                >
                  <ArrowLeft size={16} /> Назад к истокам
                </button>

                <div className="bg-white border-2 border-noble-gold shadow-2xl p-0 overflow-hidden">
                  <div className="bg-[#F9F7F2] p-12 border-b border-noble-gold flex flex-col items-center gap-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 border-b border-l border-noble-gold/20 -translate-y-1/2 translate-x-1/2 rotate-45"></div>
                    <div className="absolute bottom-0 left-0 w-32 h-32 border-t border-r border-noble-gold/20 translate-y-1/2 -translate-x-1/2 rotate-45"></div>
                    
                    <div className="w-52 h-52 bg-white border-4 border-noble-gold flex items-center justify-center text-[100px] font-serif text-noble-dark-blue shadow-xl">
                      {selectedLetter.symbol}
                    </div>
                    <div className="text-center space-y-3 relative z-10">
                      <h2 className="text-5xl font-serif font-black text-noble-blue uppercase underline decoration-noble-gold decoration-4 underline-offset-12">{selectedLetter.name}</h2>
                      <p className="text-noble-muted-gold font-sans text-xs font-bold tracking-[0.4em] pt-4">
                        {selectedLetter.number ? `ЧИСЛОВОЕ ЗНАЧЕНИЕ: ${selectedLetter.number}` : 'БЕЗ ЧИСЛОВОГО ЗНАЧЕНИЯ'}
                      </p>
                    </div>
                  </div>

                  <div className="p-10 lg:p-16 space-y-16">
                    <section className="space-y-6">
                      <h4 className="text-[10px] font-bold text-noble-muted-gold uppercase tracking-[0.3em] flex items-center gap-3">
                        <div className="w-4 h-[1px] bg-noble-gold"></div> СУТЬ И ГЛУБИННЫЙ ОБРАЗ
                      </h4>
                      <p className="text-noble-blue text-xl leading-relaxed italic font-light">
                         {selectedLetter.description}
                      </p>
                    </section>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <section className="bg-sky-50 p-10 rounded-sm border border-sky-100 space-y-6">
                        <h4 className="text-[10px] font-bold text-sky-600 uppercase tracking-[0.3em] flex items-center gap-2">
                          <Sparkles size={16} /> Духовная практика
                        </h4>
                        <p className="text-blue-900 leading-relaxed text-base italic">
                          {selectedLetter.practice}
                        </p>
                      </section>

                      <section className="bg-noble-dark-blue p-10 rounded-sm border border-noble-gold space-y-6">
                        <h4 className="text-[10px] font-bold text-noble-gold uppercase tracking-[0.3em] flex items-center gap-2">
                          <Send size={16} /> Письменная рефлексия
                        </h4>
                        <div className="space-y-4">
                            <p className="text-white text-base leading-relaxed">{selectedLetter.reflection}</p>
                            <div className="relative">
                              <textarea
                                placeholder="Ваши раздумья..."
                                className="w-full px-4 py-3 h-32 bg-white/5 border border-white/20 rounded-none focus:border-noble-gold outline-none transition-all text-white text-sm italic"
                              />
                            </div>
                        </div>
                      </section>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Details */}
        <footer className="h-14 border-t border-noble-gold bg-white flex items-center justify-between px-10 mt-auto">
          <span className="text-[10px] text-noble-muted-gold uppercase tracking-[0.2em] font-bold">Лето 7534 от С.М.З.Х.</span>
          <div className="flex gap-8">
             {['Энергия', 'Числа', 'Образы'].map(tag => (
               <span key={tag} className="text-[10px] text-sky-600 uppercase tracking-widest font-bold cursor-pointer hover:text-noble-gold transition-colors">{tag}</span>
             ))}
          </div>
        </footer>
      </main>

      {/* Decorative Overlays */}
      <div className="fixed top-0 right-0 w-px h-screen bg-noble-gold/10 hidden xl:block"></div>
    </div>
  );
}
