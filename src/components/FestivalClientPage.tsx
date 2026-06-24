'use client';

import { useState, useMemo } from 'react';
import { Sparkles, HelpCircle } from 'lucide-react';
import { FestivalItem } from '../lib/api';
import Header from './Header';
import Footer from './Footer';
import FilterSection from './FilterSection';
import FestivalCard from './FestivalCard';
import FestivalDetailModal from './FestivalDetailModal';

interface FestivalClientPageProps {
  initialFestivals: FestivalItem[];
}

export default function FestivalClientPage({ initialFestivals }: FestivalClientPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGugun, setSelectedGugun] = useState('전체');
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);
  const [selectedFee, setSelectedFee] = useState<'all' | 'free' | 'paid'>('all');
  
  const [selectedFestival, setSelectedFestival] = useState<FestivalItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Dynamically extract unique Guguns
  const guguns = useMemo(() => {
    const list = initialFestivals.map((f) => f.gugun).filter(Boolean);
    const unique = Array.from(new Set(list)).sort();
    return ['전체', ...unique];
  }, [initialFestivals]);

  // Handle resetting all filters
  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedGugun('전체');
    setSelectedMonth(null);
    setSelectedFee('all');
  };

  // Filter festivals based on states
  const filteredFestivals = useMemo(() => {
    return initialFestivals.filter((fest) => {
      // 1. Text Search Filter (Title, tagline, location, description, address)
      if (searchTerm.trim() !== '') {
        const query = searchTerm.toLowerCase();
        const titleMatch = fest.title.toLowerCase().includes(query);
        const taglineMatch = fest.tagline.toLowerCase().includes(query);
        const subtitleMatch = fest.subtitle.toLowerCase().includes(query);
        const placeMatch = fest.place.toLowerCase().includes(query);
        const descMatch = fest.description.toLowerCase().includes(query);
        const addrMatch = fest.addr1.toLowerCase().includes(query) || fest.addr2.toLowerCase().includes(query);
        
        if (!titleMatch && !taglineMatch && !subtitleMatch && !placeMatch && !descMatch && !addrMatch) {
          return false;
        }
      }

      // 2. Gugun (District) Filter
      if (selectedGugun !== '전체' && fest.gugun !== selectedGugun) {
        return false;
      }

      // 3. Month Filter
      if (selectedMonth !== null) {
        if (!fest.months.includes(selectedMonth)) {
          return false;
        }
      }

      // 4. Fee Filter
      if (selectedFee !== 'all') {
        const wantsFree = selectedFee === 'free';
        if (fest.isFree !== wantsFree) {
          return false;
        }
      }

      return true;
    });
  }, [initialFestivals, searchTerm, selectedGugun, selectedMonth, selectedFee]);

  const handleOpenDetails = (festival: FestivalItem) => {
    setSelectedFestival(festival);
    setIsModalOpen(true);
  };

  const handleCloseDetails = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50 transition-colors duration-300">
      <Header />

      {/* Main Content */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        
        {/* Hero Banner Section */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-700 py-12 px-6 sm:px-12 text-white shadow-xl dark:from-cyan-950/80 dark:via-blue-950/80 dark:to-indigo-950/80 border border-blue-500/10 transition-all duration-300">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-400/20 via-transparent to-transparent pointer-events-none" />
          <div className="relative max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md px-3 py-1 text-xs font-bold tracking-wider uppercase text-cyan-200">
              <Sparkles className="h-3.5 w-3.5" />
              부산광역시 공식 제휴 데이터
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              바다와 열정의 도시, <br className="xs:hidden" />
              부산의 축제를 만나보세요
            </h1>
            <p className="text-sm sm:text-base text-zinc-100 font-medium max-w-lg leading-relaxed">
              사계절 내내 지루할 틈 없는 오색빛깔 부산 축제 가이드! 
              원하는 일정과 지역, 비용에 맞춰 나만의 최적의 코스를 탐색하세요.
            </p>
          </div>
        </section>

        {/* Filter Section */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-2 px-1">
            필터로 맞춤 검색하기
          </h2>
          <FilterSection
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedGugun={selectedGugun}
            setSelectedGugun={setSelectedGugun}
            guguns={guguns}
            selectedMonth={selectedMonth}
            setSelectedMonth={setSelectedMonth}
            selectedFee={selectedFee}
            setSelectedFee={setSelectedFee}
            totalCount={filteredFestivals.length}
            onReset={handleResetFilters}
          />
        </section>

        {/* Festival Grid / List Section */}
        <section className="space-y-6">
          <h2 className="text-lg font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-2 px-1">
            축제 목록
          </h2>

          {filteredFestivals.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
              {filteredFestivals.map((festival) => (
                <div key={festival.id} className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <FestivalCard 
                    festival={festival} 
                    onOpenDetails={handleOpenDetails} 
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-zinc-200 bg-white py-16 px-4 text-center dark:border-zinc-800 dark:bg-zinc-900/20 backdrop-blur-sm">
              <HelpCircle className="h-12 w-12 text-zinc-400 dark:text-zinc-500 mb-3" />
              <h3 className="text-base font-bold text-zinc-800 dark:text-zinc-200">
                조건에 맞는 축제가 없습니다.
              </h3>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                검색어나 필터 조건을 조정하거나 초기화 버튼을 클릭해보세요.
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2 px-4 text-xs transition-colors shadow-md shadow-blue-500/10 cursor-pointer"
              >
                검색 조건 전체 초기화
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer />

      {/* Detail View Modal */}
      <FestivalDetailModal
        key={selectedFestival?.id ?? 'none'}
        festival={selectedFestival}
        isOpen={isModalOpen}
        onClose={handleCloseDetails}
      />
    </div>
  );
}
