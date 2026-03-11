'use client';

import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Search } from 'lucide-react';

const bottomNavItems = [
  { label: 'Trang chủ', href: '#trang-chu' },
  { label: 'Giới thiệu', href: '#gioi-thieu' },
  { label: 'Dịch vụ', href: '#dich-vu' },
  { label: 'Tin tức', href: '#tin-tuc' },
  { label: 'Liên hệ', href: '#lien-he' },
];

const recentSearches = [
  'Vận chuyển đường biển',
  'Kho bãi logistics',
  'Báo giá container',
];

const popularSearches = [
  'Dịch vụ vận tải',
  'Tracking đơn hàng',
  'Hải quan ủy thác',
  'Khai báo điện tử',
];

const SCROLL_THRESHOLD = 24;
const SCROLL_DIRECTION_THRESHOLD = 10;

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const lastScrollY = React.useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight;

      setIsScrolled(scrollY > SCROLL_THRESHOLD);

      if (scrollY <= heroHeight) {
        setIsVisible(true);
      } else {
        const delta = scrollY - lastScrollY.current;
        if (Math.abs(delta) > SCROLL_DIRECTION_THRESHOLD) {
          setIsVisible(delta < 0);
        }
      }
      lastScrollY.current = scrollY;
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const headerBg = isScrolled
    ? 'bg-white text-neutral-800 shadow-sm'
    : 'bg-gradient-to-b from-transparent to-black/40 text-white';
  const borderBottomClass = isScrolled ? 'border-neutral-100' : 'border-white/5';

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 w-full transition-all duration-300 ${headerBg} ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}
    >
      <div className="mx-auto max-w-7xl px-4 py-2 sm:px-6 lg:px-8">
        {/* Top header */}
        <div className="flex h-16 items-center justify-between">
          {/* Logo trái ngoài cùng */}
          <a href="#" className="flex cursor-pointer items-center">
            <img
              width={900}
              height={270}
              src="https://8324.matbao.website/wp-content/uploads/2025/05/Logo-MBWS-Trang-1.svg"
              alt="Mắt Bão WS"
              className={`header-logo-dark h-9 w-auto sm:h-10 ${isScrolled ? 'brightness-0' : ''}`}
            />
          </a>

          {/* Search + Yêu cầu báo giá phải ngoài cùng */}
          <div className="flex items-center gap-4">
            <Sheet open={searchOpen} onOpenChange={setSearchOpen}>
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className={`cursor-pointer inline-flex h-10 w-10 items-center justify-center rounded-full border transition hover:bg-black/10 ${isScrolled ? 'border-neutral-300 text-neutral-700 hover:border-neutral-400' : 'border-white/40 text-white/90 hover:border-white hover:text-white'}`}
                aria-label="Tìm kiếm"
              >
                <Search className="h-4 w-4" />
              </button>
              <SheetContent side="right" className="w-full sm:max-w-md p-6">
                <SheetHeader className="space-y-4 border-b border-border pb-4">
                  <SheetTitle className="text-left text-lg font-light">
                    Tìm kiếm
                  </SheetTitle>
                  <div className="relative">
                    <input
                      type="search"
                      placeholder="Nhập từ khóa tìm kiếm..."
                      autoFocus
                      className="w-full rounded-lg border border-input bg-background py-3 pl-4 pr-11 text-base font-light text-foreground placeholder:text-muted-foreground outline-none transition focus:ring-2 focus:ring-ring focus:ring-offset-2"
                    />
                    <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  </div>
                </SheetHeader>
                <div className="flex flex-col gap-6 pt-6">
                  <div>
                    <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Tìm kiếm gần đây
                    </p>
                    <ul className="space-y-1">
                      {recentSearches.map((item) => (
                        <li key={item}>
                          <button
                            type="button"
                            className="w-full cursor-pointer rounded-md px-3 py-2 text-left text-sm font-light text-foreground transition-colors hover:bg-muted"
                          >
                            {item}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Tìm kiếm phổ biến
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {popularSearches.map((item) => (
                        <button
                          key={item}
                          type="button"
                          className="cursor-pointer rounded-full border border-border bg-muted/50 px-4 py-2 text-sm font-light text-foreground transition-colors hover:bg-muted"
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
            <Button className="h-11 cursor-pointer rounded-none bg-[#f47b20] px-6 text-base font-light tracking-wide text-white hover:bg-[#f47b20]/90">
              YÊU CẦU BÁO GIÁ
            </Button>
          </div>
        </div>

        {/* Bottom header */}
        <div className={`flex h-12 items-center justify-between border-t ${borderBottomClass}`}>
          {/* Menu trái ngoài cùng */}
          <nav className="flex flex-wrap items-center gap-8 text-base">
            {bottomNavItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`rounded px-2 py-1.5 text-base font-light tracking-wide transition-colors ${isScrolled ? 'text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900' : 'text-white/90 hover:bg-white/10 hover:text-white'}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Button phải ngoài cùng */}
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              className={`h-9 cursor-pointer rounded-sm px-4 text-base font-light tracking-wide transition-colors ${isScrolled ? 'border-neutral-300 bg-transparent text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900' : 'border-white/60 bg-transparent text-white hover:bg-white/10 hover:text-white'}`}
            >
              Đăng ký ngay
            </Button>
            <Button
              className={`h-9 cursor-pointer rounded-sm px-4 text-base font-light tracking-wide transition-colors ${isScrolled ? 'bg-neutral-600 text-white hover:bg-neutral-700' : 'bg-white text-neutral-900 hover:bg-neutral-100'}`}
            >
              Yêu cầu gọi lại
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
