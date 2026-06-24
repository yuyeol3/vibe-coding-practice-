'use client';

import { useEffect, useState } from 'react';
import { X, MapPin, Calendar, CreditCard, Phone, Globe, Navigation, Copy, Check, Accessibility, AlertCircle } from 'lucide-react';
import Image from 'next/image';
import { FestivalItem } from '../lib/api';

interface FestivalDetailModalProps {
  festival: FestivalItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function FestivalDetailModal({ festival, isOpen, onClose }: FestivalDetailModalProps) {
  const [imageError, setImageError] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';

      // Escape key to close
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'unset';
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen || !festival) return null;

  const handleCopyAddress = () => {
    const address = festival.addr1 || festival.addr2 || festival.mainPlace || festival.place;
    if (address) {
      navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const naverMapUrl = `https://map.naver.com/v5/search/${encodeURIComponent(festival.addr1 || festival.title)}`;
  const kakaoMapUrl = `https://map.kakao.com/?q=${encodeURIComponent(festival.addr1 || festival.title)}`;

  // Parse description text paragraphs
  const paragraphs = festival.description
    ? festival.description.split('\n').filter((p) => p.trim() !== '')
    : [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">

      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm transition-opacity duration-300"
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-zinc-200/50 bg-white shadow-2xl dark:border-zinc-800/80 dark:bg-zinc-950 transition-all duration-300 scrollbar-thin scrollbar-thumb-zinc-200 dark:scrollbar-thumb-zinc-800 animate-in fade-in zoom-in-95 duration-200">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900/60 text-white backdrop-blur-sm hover:bg-zinc-900 dark:bg-zinc-850 dark:hover:bg-zinc-800 transition-colors shadow-lg cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Large Header Image */}
        <div className="relative aspect-video md:aspect-[21/9] w-full bg-zinc-100 dark:bg-zinc-900">
          {!imageError && festival.imageNormal ? (
            <Image
              src={festival.imageNormal}
              alt={festival.title}
              fill
              className="object-cover"
              onError={() => setImageError(true)}
              unoptimized
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-600 p-8 text-center text-white">
              <div className="text-5xl font-extrabold tracking-tight opacity-30 select-none">
                BUSAN FESTIVAL
              </div>
              <div className="mt-3 text-lg font-bold">
                {festival.title}
              </div>
            </div>
          )}

          {/* Title Overlay for Desktop */}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/20 to-transparent flex items-end p-6 md:p-8">
            <div className="text-white space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-blue-600 px-2.5 py-1 text-xs font-bold tracking-wide uppercase">
                  {festival.gugun}
                </span>
                <span className={`rounded-lg px-2.5 py-1 text-xs font-bold tracking-wide ${festival.isFree ? 'bg-emerald-600' : 'bg-rose-600'
                  }`}>
                  {festival.isFree ? '무료 입장' : '유료 입장'}
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                {festival.title}
              </h2>
              {festival.tagline && (
                <p className="text-xs md:text-sm text-zinc-200 font-medium tracking-wide">
                  {festival.tagline}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Detailed Content Grid */}
        <div className="p-6 md:p-8 grid gap-8 md:grid-cols-3">

          {/* Main Info (Left 2 columns) */}
          <div className="md:col-span-2 space-y-6">

            {/* Description */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-150 border-b border-zinc-100 dark:border-zinc-800 pb-2 flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                축제 소개
              </h3>
              {paragraphs.length > 0 ? (
                <div className="space-y-4 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed font-normal">
                  {paragraphs.map((p, index) => (
                    <p key={index}>{p}</p>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-zinc-500 dark:text-zinc-400 italic">
                  상세 설명 정보가 존재하지 않습니다.
                </p>
              )}
            </div>

            {/* Accessibility Info (Barrier Free) */}
            {festival.accessibility && (
              <div className="rounded-2xl bg-emerald-50/50 p-5 border border-emerald-100/50 dark:bg-emerald-950/10 dark:border-emerald-900/30 space-y-3">
                <h4 className="flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-400">
                  <Accessibility className="h-5 w-5 shrink-0" />
                  장애인 편의 정보 및 배리어 프리 서비스
                </h4>
                <p className="text-xs text-emerald-700 dark:text-emerald-300 leading-relaxed font-medium">
                  {festival.accessibility}
                </p>
              </div>
            )}

            {/* Traffic directions */}
            {festival.traffic && (
              <div className="space-y-3 rounded-2xl bg-zinc-50 p-5 border border-zinc-100 dark:bg-zinc-900/30 dark:border-zinc-800/60">
                <h4 className="flex items-center gap-2 text-sm font-bold text-zinc-850 dark:text-zinc-200">
                  <Navigation className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  교통 및 주차 안내
                </h4>
                <div className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal whitespace-pre-line">
                  {festival.traffic}
                </div>
              </div>
            )}
          </div>

          {/* Quick Details Sidebar (Right 1 column) */}
          <div className="space-y-5">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-150 border-b border-zinc-100 dark:border-zinc-800 pb-2">
              상세 안내
            </h3>

            <div className="space-y-4 text-xs font-normal">
              {/* Date */}
              <div className="flex gap-3">
                <Calendar className="h-4.5 w-4.5 text-zinc-400 dark:text-zinc-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="block font-bold text-zinc-500 dark:text-zinc-400">축제 기간</span>
                  <span className="text-zinc-800 dark:text-zinc-200">
                    {festival.dateRange || '상세 정보 참조'}
                  </span>
                  {festival.usageDay && (
                    <span className="block text-[11px] text-zinc-500 dark:text-zinc-400">
                      ({festival.usageDay})
                    </span>
                  )}
                </div>
              </div>

              {/* Venue / Location */}
              <div className="flex gap-3">
                <MapPin className="h-4.5 w-4.5 text-zinc-400 dark:text-zinc-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="block font-bold text-zinc-500 dark:text-zinc-400">개최 장소</span>
                  <span className="text-zinc-800 dark:text-zinc-200">
                    {festival.mainPlace || festival.place || '부산광역시'}
                  </span>
                  <span className="block text-zinc-500 dark:text-zinc-400">
                    {festival.addr1} {festival.addr2}
                  </span>

                  {/* Address Copy and Map Actions */}
                  <div className="pt-2 flex flex-wrap gap-2">
                    <button
                      onClick={handleCopyAddress}
                      className="flex items-center gap-1 rounded-lg border border-zinc-200 bg-white py-1 px-2.5 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-[10px] font-semibold text-zinc-700 dark:text-zinc-300 transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                          <span>복사 완료</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>주소 복사</span>
                        </>
                      )}
                    </button>
                    <a
                      href={naverMapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 rounded-lg border border-zinc-200 bg-white py-1 px-2.5 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-[10px] font-semibold text-zinc-700 dark:text-zinc-300 transition-colors"
                    >
                      <span>네이버 지도</span>
                    </a>
                    <a
                      href={kakaoMapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 rounded-lg border border-zinc-200 bg-white py-1 px-2.5 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-[10px] font-semibold text-zinc-700 dark:text-zinc-300 transition-colors"
                    >
                      <span>카카오 맵</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Fee */}
              <div className="flex gap-3">
                <CreditCard className="h-4.5 w-4.5 text-zinc-400 dark:text-zinc-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="block font-bold text-zinc-500 dark:text-zinc-400">이용 요금</span>
                  <span className="text-zinc-800 dark:text-zinc-200 whitespace-pre-line">
                    {festival.fee}
                  </span>
                </div>
              </div>

              {/* Tel */}
              {festival.tel && (
                <div className="flex gap-3">
                  <Phone className="h-4.5 w-4.5 text-zinc-400 dark:text-zinc-500 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="block font-bold text-zinc-500 dark:text-zinc-400">문의처</span>
                    <a
                      href={`tel:${festival.tel}`}
                      className="text-blue-600 dark:text-blue-400 hover:underline font-semibold"
                    >
                      {festival.tel}
                    </a>
                  </div>
                </div>
              )}

              {/* Website link */}
              {festival.homepage && (
                <div className="flex gap-3 pt-2">
                  <Globe className="h-4.5 w-4.5 text-zinc-400 dark:text-zinc-500 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="block font-bold text-zinc-500 dark:text-zinc-400">공식 웹사이트</span>
                    <a
                      href={festival.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-bold text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      <span>공식 홈페이지 방문</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
