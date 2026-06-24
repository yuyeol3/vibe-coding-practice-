'use client';

import { Search, MapPin, Calendar, CreditCard, X, RefreshCw } from 'lucide-react';

interface FilterSectionProps {
  searchTerm: string;
  setSearchTerm: (s: string) => void;
  selectedGugun: string;
  setSelectedGugun: (g: string) => void;
  guguns: string[];
  selectedMonth: number | null;
  setSelectedMonth: (m: number | null) => void;
  selectedFee: 'all' | 'free' | 'paid';
  setSelectedFee: (f: 'all' | 'free' | 'paid') => void;
  totalCount: number;
  onReset: () => void;
}

export default function FilterSection({
  searchTerm,
  setSearchTerm,
  selectedGugun,
  setSelectedGugun,
  guguns,
  selectedMonth,
  setSelectedMonth,
  selectedFee,
  setSelectedFee,
  totalCount,
  onReset,
}: FilterSectionProps) {
  const months = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <div className="w-full space-y-6 rounded-2xl border border-zinc-200/60 bg-white p-5 shadow-sm dark:border-zinc-800/60 dark:bg-zinc-900/50 backdrop-blur-sm transition-all duration-300">
      
      {/* Search & Reset */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-zinc-400 dark:text-zinc-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="축제 이름, 장소, 키워드를 검색해보세요..."
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50/50 py-3 pr-10 pl-12 text-sm text-zinc-800 placeholder-zinc-400 outline-none focus:border-blue-500 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950/50 dark:text-zinc-200 dark:placeholder-zinc-500 dark:focus:border-blue-400 dark:focus:bg-zinc-950 transition-all duration-200"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/80 dark:text-zinc-500"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <button
          onClick={onReset}
          className="flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white py-3 px-4 text-sm font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/80 transition-all duration-200 shadow-sm"
        >
          <RefreshCw className="h-4 w-4" />
          필터 초기화
        </button>
      </div>

      {/* District (Gugun) Filter */}
      <div className="space-y-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
          <MapPin className="h-3.5 w-3.5" />
          <span>부산 지역구 필터</span>
        </div>
        <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-zinc-200 dark:scrollbar-thumb-zinc-800">
          <button
            onClick={() => setSelectedGugun('전체')}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer ${
              selectedGugun === '전체'
                ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/20'
                : 'border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800'
            }`}
          >
            전체
          </button>
          {guguns
            .filter((g) => g !== '전체')
            .map((gugun) => (
              <button
                key={gugun}
                onClick={() => setSelectedGugun(gugun)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer ${
                  selectedGugun === gugun
                    ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/20'
                    : 'border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800'
                }`}
              >
                {gugun}
              </button>
            ))}
        </div>
      </div>

      {/* Month & Fee Filters Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        
        {/* Month Filter */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
            <Calendar className="h-3.5 w-3.5" />
            <span>개최 월별 필터</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setSelectedMonth(null)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer ${
                selectedMonth === null
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800'
              }`}
            >
              전체
            </button>
            {months.map((month) => (
              <button
                key={month}
                onClick={() => setSelectedMonth(month)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer ${
                  selectedMonth === month
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800'
                }`}
              >
                {month}월
              </button>
            ))}
          </div>
        </div>

        {/* Fee Filter */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
            <CreditCard className="h-3.5 w-3.5" />
            <span>이용 요금 필터</span>
          </div>
          <div className="flex rounded-xl border border-zinc-200 bg-zinc-50 p-1 dark:border-zinc-800 dark:bg-zinc-950/50 w-full sm:w-80">
            {(['all', 'free', 'paid'] as const).map((fee) => (
              <button
                key={fee}
                onClick={() => setSelectedFee(fee)}
                className={`flex-1 rounded-lg py-2 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  selectedFee === fee
                    ? 'bg-white text-blue-600 shadow-sm dark:bg-zinc-900 dark:text-blue-400'
                    : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200'
                }`}
              >
                {fee === 'all' ? '전체 요금' : fee === 'free' ? '무료 축제' : '유료 축제'}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Summary info */}
      <div className="border-t border-zinc-150 pt-4 dark:border-zinc-800/80 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
        <div>
          총 <span className="font-semibold text-blue-600 dark:text-blue-400">{totalCount}</span>개의 축제가 검색되었습니다.
        </div>
        {(searchTerm || selectedGugun !== '전체' || selectedMonth !== null || selectedFee !== 'all') && (
          <span className="text-zinc-400 dark:text-zinc-500">필터 적용 중</span>
        )}
      </div>

    </div>
  );
}
