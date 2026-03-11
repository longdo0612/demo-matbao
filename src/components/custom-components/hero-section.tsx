"use client"

import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="flex h-full w-full items-stretch">
      <div className="mx-auto flex w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        {/* Text + CTA */}
        <div className="grid w-full grid-cols-1 items-start gap-10 lg:grid-cols-3 lg:gap-16">
          {/* Left Content - 2/3 width */}
          <div className="flex flex-col justify-start space-y-6 pt-6 sm:pt-8 lg:pt-12 lg:col-span-2">
            <div className="space-y-4">
              <h1 className="text-4xl leading-tight font-medium tracking-normal text-white drop-shadow-sm sm:text-5xl lg:text-6xl">
                Dẫn đầu về các giải pháp vận tải và hậu cần đáng tin cậy
              </h1>
              <p className="text-lg leading-relaxed font-light tracking-normal text-white/90 drop-shadow-sm sm:text-xl">
                Chúng tôi cung cấp các dịch vụ vận tải đường bộ với tiêu chí an
                toàn, tin cậy và hiệu quả. Chúng tôi luôn tận tâm giao hàng hóa
                của bạn đúng tiến độ, mọi lúc, đảm bảo doanh nghiệp của bạn luôn
                phát triển.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:gap-6">
              <Button
                size="lg"
                className="flex h-12 cursor-pointer items-center gap-2 rounded-sm bg-[#f47b20] px-8 text-lg font-light text-white hover:bg-[#f47b20]/90"
              >
                Khám phá các dịch vụ
              </Button>
            </div>
          </div>

          {/* Spacer 1/3 */}
          <div className="hidden lg:col-span-1 lg:block" aria-hidden />
        </div>
      </div>
    </section>
  )
}
