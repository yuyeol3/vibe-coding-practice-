import type { Metadata } from 'next';
import { fetchFestivals } from '../lib/api';
import FestivalClientPage from '../components/FestivalClientPage';

export const metadata: Metadata = {
  title: '축제해, 부산 | 부산광역시 축제 정보 가이드',
  description: '부산광역시 공식 공공 API 데이터를 연동하여 해운대 모래축제, 부산불꽃축제, 바다축제 등 부산의 모든 축제 정보를 위치, 일정, 비용별로 쉽게 찾을 수 있는 가이드 서비스입니다.',
  keywords: ['부산 축제', '부산 여행', '해운대 모래축제', '부산불꽃축제', '부산 관광', '부산 가볼만한곳', '축제 필터'],
  openGraph: {
    title: '축제해, 부산 | 부산광역시 축제 정보 가이드',
    description: '부산광역시 공식 공공 API 데이터를 연동하여 부산의 모든 축제 정보를 쉽게 찾을 수 있는 서비스입니다.',
    type: 'website',
    locale: 'ko_KR',
    siteName: '축제해, 부산',
  },
};

// Next.js Server Component
export default async function Home() {
  // Fetch data on the server side
  const festivals = await fetchFestivals();

  return <FestivalClientPage initialFestivals={festivals} />;
}
