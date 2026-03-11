"use client"

import { useEffect, useState } from "react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Award,
  ShieldCheck,
  Timer,
  UserRound,
} from "lucide-react"

const benefits = [
  {
    icon: Timer,
    title: "Hàng chục năm kinh nghiệm",
    description:
      "Hơn 20 năm đồng hành cùng các doanh nghiệp trong lĩnh vực logistics và vận tải đường bộ.",
  },
  {
    icon: ShieldCheck,
    title: "Độ tin cậy và an toàn",
    description:
      "Quy trình vận hành chuẩn hóa, đội xe được bảo dưỡng định kỳ và giám sát thời gian thực.",
  },
  {
    icon: UserRound,
    title: "Dịch vụ cá nhân hóa",
    description:
      "Giải pháp được thiết kế riêng theo nhu cầu của từng doanh nghiệp, linh hoạt và minh bạch.",
  },
]

type StatConfig = {
  label: string
  value: number
}

const stats: StatConfig[] = [
  {
    label: "Gói hàng đã giao",
    value: 10_000_000,
  },
  {
    label: "Số km đã đi",
    value: 250_000_000,
  },
  {
    label: "Quan hệ đối tác được xây dựng",
    value: 2_000,
  },
]

function useCountUp(target: number, duration = 1200) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    let frame: number
    const start = performance.now()

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(target * eased))
      if (progress < 1) {
        frame = requestAnimationFrame(tick)
      }
    }

    frame = requestAnimationFrame(tick)

    return () => cancelAnimationFrame(frame)
  }, [target, duration])

  return value
}

function formatStat(value: number) {
  if (value >= 1_000_000) {
    return `${Math.round(value / 1_000_000)}M+`
  }
  if (value >= 1_000) {
    return `${value.toLocaleString("en-US")}+`
  }
  return value.toString()
}

export function WhyChooseUs() {
  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-3 lg:gap-16">
          {/* Hình ảnh xe tải + nhân viên kho */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              <div className="relative grid gap-4 sm:grid-cols-[2fr,1.4fr]">
                <div className="overflow-hidden rounded-2xl border border-neutral-200/70 bg-neutral-50">
                  <img
                    src="/why-us-1.jpg"
                    alt="Xe tải đường dài của doanh nghiệp logistics"
                    className="aspect-video w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-col justify-between gap-4">
                  <div className="overflow-hidden rounded-2xl border border-neutral-200/70 bg-neutral-50">
                    <img
                      src="/woman-hero.jpg"
                      alt="Nhân viên kho vận hành chuyên nghiệp"
                      className="aspect-video w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="rounded-2xl border border-dashed border-orange-500/40 bg-orange-50/60 p-4 text-sm leading-relaxed text-neutral-700">
                    <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-orange-600">
                      <Award className="h-4 w-4 text-orange-500" />
                      <span>Vận tải đường bộ ưu tú</span>
                    </div>
                    <p className="mt-2 font-semibold text-neutral-900">
                      2023–2024 Champion
                    </p>
                    <p className="mt-1 text-xs text-neutral-600">
                      Được vinh danh bởi các đối tác trong nước nhờ hiệu suất giao hàng
                      đúng hẹn và tiêu chuẩn an toàn vượt trội.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Nội dung Why Choose Us */}
          <div className="flex flex-col gap-6">
            <div className="space-y-3">
              <Badge variant="outline" className="gap-2">
                <span className="h-2 w-2 rounded-full bg-orange-500" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em]">
                  Tại sao chọn chúng tôi?
                </span>
              </Badge>
              <h2 className="text-balance text-2xl font-semibold leading-snug text-neutral-900 sm:text-3xl lg:text-4xl">
                Thúc đẩy thành công bằng sự cống hiến và đổi mới
              </h2>
              <p className="text-sm leading-relaxed text-neutral-600 sm:text-base">
                Trong một ngành quan trọng như vận tải và logistics, đối tác phù hợp
                không chỉ giúp tối ưu chi phí mà còn mở ra lợi thế cạnh tranh mới.
                Chúng tôi đồng hành cùng doanh nghiệp để xây dựng chuỗi cung ứng
                linh hoạt, minh bạch và bền vững.
              </p>
            </div>

            <div className="grid gap-4">
              {benefits.map((benefit) => (
                <Card key={benefit.title}>
                  <CardHeader>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50">
                      <benefit.icon className="h-5 w-5 text-orange-500" />
                    </div>
                    <div>
                      <CardTitle>{benefit.title}</CardTitle>
                      <CardDescription>{benefit.description}</CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Stats section */}
        <div className="mt-14 flex justify-center">
          <Card className="w-full max-w-3xl border-none bg-slate-50/80 p-6 shadow-none ring-0">
            <div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-3">
              {stats.map((stat) => {
                const current = useCountUp(stat.value)
                return (
                  <div
                    key={stat.label}
                    className="flex flex-col items-center justify-center gap-2"
                  >
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-semibold tracking-tight text-orange-600 sm:text-5xl">
                        {formatStat(current)}
                      </span>
                      <span className="h-4 w-px bg-orange-300/70" />
                    </div>
                    <p className="max-w-[12rem] text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                )
              })}
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}

