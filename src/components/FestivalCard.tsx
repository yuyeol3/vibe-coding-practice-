'use client';

import { useState } from 'react';
import { MapPin, Calendar, ArrowRight, Accessibility } from 'lucide-react';
import Image from 'next/image';
import { FestivalItem } from '../lib/api';

interface FestivalCardProps {
  festival: FestivalItem;
  onOpenDetails: (festival: FestivalItem) => void;
}

export default function FestivalCard({ festival, onOpenDetails }: FestivalCardProps) {
  const [imageError, setImageError] = useState(false);

  // Fallback styling gradient based on ID to make different cards look unique
  const getGradient = (id: number) => {
    const gradients = [
      'from-cyan-500 via-blue-500 to-indigo-600',
      'from-indigo-500 via-purple-500 to-pink-500',
      'from-emerald-400 via-teal-500 to-cyan-600',
      'from-rose-500 via-orange-500 to-amber-500',
    ];
    return gradients[id % gradients.length];
  };

  return (
    <div className="group flex flex-col h-full overflow-hidden rounded-2xl border border-zinc-200/60 bg-white shadow-sm hover:shadow-md hover:border-blue-500/30 dark:border-zinc-800/60 dark:bg-zinc-900/40 transition-all duration-300">
      
      {/* Image Area */}
      <div className="relative aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-zinc-950">
        {!imageError && festival.imageNormal ? (
          <Image
            src={festival.imageNormal}
            alt={festival.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => setImageError(true)}
            unoptimized // Bypass Next.js standard optimization if it has trouble with public data image urls
          />
        ) : (
          <div className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${getGradient(festival.id)} p-6 text-center text-white`}>
            <div className="text-4xl font-extrabold tracking-tight opacity-40 select-none">
              BUSAN
            </div>
            <div className="mt-2 text-sm font-bold truncate max-w-full px-2">
              {festival.title}
            </div>
          </div>
        )}

        {/* Gugun Badge */}
        <span className="absolute top-3 left-3 rounded-lg bg-zinc-950/70 backdrop-blur-md px-2.5 py-1 text-[11px] font-bold text-white tracking-wide">
          {festival.gugun}
        </span>

        {/* Free/Paid Badge */}
        <span className={`absolute top-3 right-3 rounded-lg px-2.5 py-1 text-[11px] font-bold tracking-wide text-white shadow-sm ${
          festival.isFree 
            ? 'bg-emerald-600/90 backdrop-blur-sm' 
            : 'bg-coral-600/90 backdrop-blur-sm bg-rose-600/90'
        }`}>
          {festival.isFree ? '무료' : '유료'}
        </span>
      </div>

      {/* Content Area */}
      <div className="flex flex-col flex-1 p-5 space-y-3">
        {/* Title & Tagline */}
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 line-clamp-1">
            {festival.title}
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium line-clamp-1">
            {festival.tagline || festival.subtitle || '부산의 대표 축제'}
          </p>
        </div>

        {/* Details snippet */}
        <div className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300 flex-1">
          <div className="flex items-start gap-1.5">
            <Calendar className="h-3.5 w-3.5 mt-0.5 text-zinc-400 dark:text-zinc-500 shrink-0" />
            <span className="line-clamp-1">{festival.dateRange || festival.usageDay || '상세 정보 참조'}</span>
          </div>
          <div className="flex items-start gap-1.5">
            <MapPin className="h-3.5 w-3.5 mt-0.5 text-zinc-400 dark:text-zinc-500 shrink-0" />
            <span className="line-clamp-1">{festival.mainPlace || festival.place || festival.addr1 || '부산광역시'}</span>
          </div>
          {festival.accessibility && (
            <div className="flex items-start gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
              <Accessibility className="h-3.5 w-3.5 mt-0.5 shrink-0" />
              <span className="line-clamp-1">장애인 편의 서비스 제공</span>
            </div>
          )}
        </div>

        {/* Action Button */}
        <button
          onClick={() => onOpenDetails(festival)}
          className="flex items-center justify-center gap-1.5 w-full mt-4 rounded-xl bg-zinc-50 hover:bg-blue-50 py-2.5 text-xs font-semibold text-zinc-700 hover:text-blue-600 dark:bg-zinc-900/60 dark:hover:bg-blue-950/40 dark:text-zinc-300 dark:hover:text-blue-400 border border-zinc-200/50 hover:border-blue-500/20 dark:border-zinc-800/80 transition-all duration-200 cursor-pointer"
        >
          <span>자세히 보기</span>
          <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
        </button>
      </div>

    </div>
  );
}
