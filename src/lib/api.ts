export interface RawFestivalItem {
  UC_SEQ: number;
  MAIN_TITLE: string;
  GUGUN_NM: string;
  LAT: number;
  LNG: number;
  PLACE: string;
  TITLE: string;
  SUBTITLE: string;
  MAIN_PLACE: string;
  ADDR1: string;
  ADDR2: string;
  CNTCT_TEL: string;
  HOMEPAGE_URL: string;
  TRFC_INFO: string;
  USAGE_DAY: string;
  USAGE_DAY_WEEK_AND_TIME: string;
  USAGE_AMOUNT: string;
  MAIN_IMG_NORMAL: string;
  MAIN_IMG_THUMB: string;
  ITEMCNTNTS: string;
  MIDDLE_SIZE_RM1: string;
}

export interface FestivalItem {
  id: number;
  title: string;
  originalTitle: string;
  gugun: string;
  lat: number;
  lng: number;
  place: string;
  tagline: string;
  subtitle: string;
  mainPlace: string;
  addr1: string;
  addr2: string;
  tel: string;
  homepage: string;
  traffic: string;
  usageDay: string;
  dateRange: string;
  fee: string;
  isFree: boolean;
  imageNormal: string;
  imageThumb: string;
  description: string;
  accessibility: string;
  months: number[];
}

// Clean titles like "부산바다축제(한,영, 중간,중번,일)" or "센텀맥주축제//영,중간,중번,일" to "부산바다축제"
export function cleanTitle(title: string): string {
  if (!title) return '';
  // Clean parenthesis suffixes containing language codes
  let cleaned = title.replace(/\s*\([^)]*(?:한|영|일|중|번|국|외|번역)[^)]*\)/gi, '');
  // Clean double slash suffixes and everything after
  cleaned = cleaned.replace(/\s*\/\/.*$/g, '');
  // Clean single slash suffixes with language indicators
  cleaned = cleaned.replace(/\s*\/+(?:한|영|일|중|번|국|외|번역|중간|중번).*$/gi, '');
  return cleaned.trim();
}

// Strip HTML tags from strings
export function stripHtml(html: string): string {
  if (!html) return '';
  let cleaned = html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<p[^>]*>/gi, '')
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&amp;/gi, '&');

  // Collapse consecutive newlines to at most 2 newlines
  cleaned = cleaned.replace(/\n{3,}/g, '\n\n');
  return cleaned.trim();
}

// Determine if a festival is free
export function checkIsFree(fee: string): boolean {
  if (!fee) return true; // Default to free if not specified
  const normalizedFee = fee.replace(/\s/g, '');
  if (normalizedFee.includes('무료')) return true;
  if (normalizedFee.includes('성인') || normalizedFee.includes('원') || normalizedFee.includes('입장료')) {
    // Double check if there's a mix but generally if it specifies an amount like "20,000원", it is paid
    if (normalizedFee.includes('무료(') || normalizedFee.includes('일부유료')) {
      return false; // Treat "partial fee" or "free (with paid options)" as paid or handle separately. Here we mark as paid if there's any fee.
    }
    return false;
  }
  return true;
}

function parsePart(s: string) {
  const nums = s.match(/\d+/g);
  if (!nums) return null;
  if (nums.length >= 3) {
    return { y: parseInt(nums[0]), m: parseInt(nums[1]), d: parseInt(nums[2]) };
  }
  if (nums.length === 2) {
    if (nums[0].length === 4) {
      return { y: parseInt(nums[0]), m: parseInt(nums[1]), d: 1 };
    } else {
      return { y: new Date().getFullYear(), m: parseInt(nums[0]), d: parseInt(nums[1]) };
    }
  }
  return null;
}

function getMonthsInRange(startStr: string, endStr: string): number[] {
  const start = parsePart(startStr);
  let end = parsePart(endStr);
  
  if (!start) return [];
  if (!end) end = start;
  
  const startYear = start.y;
  let endYear = end.y;
  
  const endNums = endStr.match(/\d+/g);
  if (endNums && endNums.length === 2) {
    endYear = startYear;
  }
  
  const startMonth = start.m;
  const endMonth = end.m;
  
  if (startMonth < 1 || startMonth > 12 || endMonth < 1 || endMonth > 12) {
    return [startMonth].filter(m => m >= 1 && m <= 12);
  }
  
  const months: number[] = [];
  let currYear = startYear;
  let currMonth = startMonth;
  
  const maxIterations = 24;
  let iter = 0;
  while (iter < maxIterations) {
    months.push(currMonth);
    if (currYear === endYear && currMonth === endMonth) break;
    currMonth++;
    if (currMonth > 12) {
      currMonth = 1;
      currYear++;
    }
    iter++;
  }
  return Array.from(new Set(months));
}

export function extractMonths(dateRange: string, usageDay: string): number[] {
  const str = (dateRange || '') + ' ' + (usageDay || '');
  const months = new Set<number>();
  
  if (dateRange && (dateRange.includes('~') || dateRange.includes('-'))) {
    const parts = dateRange.split(/[~-]/);
    if (parts.length === 2) {
      const rangeMonths = getMonthsInRange(parts[0].trim(), parts[1].trim());
      rangeMonths.forEach(m => months.add(m));
    }
  }
  
  const monthRegex = /(\d{1,2})\s*월/g;
  let match;
  while ((match = monthRegex.exec(str)) !== null) {
    const m = parseInt(match[1]);
    if (m >= 1 && m <= 12) months.add(m);
  }
  
  const dotMonthRegex = /(?:^|\s|\b)(\d{1,2})\s*\.\s*(?:\d{1,2})\s*\./g;
  while ((match = dotMonthRegex.exec(str)) !== null) {
    const m = parseInt(match[1]);
    if (m >= 1 && m <= 12) months.add(m);
  }
  
  return Array.from(months).sort((a, b) => a - b);
}

// Transform raw API data to clean frontend-friendly model
export function transformFestival(raw: RawFestivalItem): FestivalItem {
  const title = cleanTitle(raw.MAIN_TITLE);
  const fee = raw.USAGE_AMOUNT || '무료';
  const isFree = checkIsFree(fee);
  const dateRange = raw.USAGE_DAY_WEEK_AND_TIME || '';
  const usageDay = raw.USAGE_DAY || '';
  const months = extractMonths(dateRange, usageDay);

  return {
    id: raw.UC_SEQ,
    title,
    originalTitle: raw.MAIN_TITLE,
    gugun: raw.GUGUN_NM || '기타',
    lat: raw.LAT,
    lng: raw.LNG,
    place: raw.PLACE || '',
    tagline: raw.TITLE || '',
    subtitle: raw.SUBTITLE || '',
    mainPlace: raw.MAIN_PLACE || '',
    addr1: raw.ADDR1 || '',
    addr2: raw.ADDR2 || '',
    tel: raw.CNTCT_TEL || '',
    homepage: raw.HOMEPAGE_URL || '',
    traffic: stripHtml(raw.TRFC_INFO || ''),
    usageDay,
    dateRange,
    fee,
    isFree,
    imageNormal: raw.MAIN_IMG_NORMAL || '',
    imageThumb: raw.MAIN_IMG_THUMB || '',
    description: stripHtml(raw.ITEMCNTNTS || ''),
    accessibility: stripHtml(raw.MIDDLE_SIZE_RM1 || ''),
    months,
  };
}

export async function fetchFestivals(): Promise<FestivalItem[]> {
  const apiKey = process.env.FESTIVAL_API_KEY;
  if (!apiKey) {
    console.error('API Key not found in environment variables.');
    return [];
  }

  const url = `https://apis.data.go.kr/6260000/FestivalService/getFestivalKr?serviceKey=${apiKey}&pageNo=1&numOfRows=100&resultType=json`;

  try {
    const res = await fetch(url, {
      next: { revalidate: 86400 }, // Cache for 24 hours (ISR)
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch festivals: ${res.statusText}`);
    }

    const data = await res.json();
    
    // Safety check on API response structure
    const items = data?.getFestivalKr?.item;
    if (!Array.isArray(items)) {
      console.warn('API returned unexpected format or empty list:', data);
      return [];
    }

    return items.map((item: RawFestivalItem) => transformFestival(item));
  } catch (error) {
    console.error('Error fetching festivals:', error);
    return [];
  }
}
