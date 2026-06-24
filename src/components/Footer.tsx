import { Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-200/50 bg-zinc-50 dark:border-zinc-800/50 dark:bg-zinc-950/30 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-indigo-600 text-white">
              <Sparkles className="h-3 w-3" />
            </div>
            <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
              축제해, 부산
            </span>
          </div>

          {/* Copyright & Info */}
          <p className="text-center text-xs text-zinc-500 dark:text-zinc-400 sm:text-left">
            &copy; {new Date().getFullYear()} 축제해, 부산. All rights reserved. <br className="sm:hidden" />
            Data provided by 공공데이터포털 (부산광역시 축제 서비스 API).
          </p>
        </div>
      </div>
    </footer>
  );
}
