"use client"

import {
  ArrowRight,
  Flame,
  Gauge,
  Leaf,
  Route,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

const coreServices = [
  {
    imageSrc: "/our-services-1.jpg",
    title: "Kho & Phân phối",
    description: "Hệ thống trung tâm hậu cần quy mô lớn với khả năng lưu trữ đa dạng và mạng lưới phân phối nội địa phủ khắp.",
  },
  {
    imageSrc: "/our-service-2.jpg",
    title: "Dịch vụ xe tải đầy đủ",
    description: "Giải pháp chuyên biệt cho lô hàng lớn với toàn bộ không gian xe tải riêng biệt, tối ưu chi phí vận hành."
  },
  {
    imageSrc: "/our-services-3.jpg",
    title: "Kiểm soát nhiệt độ",
    description: "Công nghệ bảo quản lạnh tiên tiến chuyên biệt cho hàng thực phẩm và y tế, duy trì chất lượng hoàn hảo.",
  },
]

const subServices = [
  {
    icon: Gauge,
    title: "Vận chuyển nhanh",
    description: "Cam kết tiến độ thần tốc cho các đơn hàng ưu tiên.",
  },
  {
    icon: Flame,
    title: "Vật liệu nguy hiểm",
    description: "Quy trình xử lý an toàn đạt chuẩn quốc tế.",
  },
  {
    icon: Route,
    title: "Tối ưu tuyến đường",
    description: "Ứng dụng AI giúp rút ngắn quãng đường và thời gian.",
  },
  {
    icon: Leaf,
    title: "Hậu cần xanh",
    description: "Giải pháp bền vững, thân thiện với môi trường.",
  },
];

export function OurServices() {
  return (
    <section className="w-full bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header - Tinh chỉnh lại Spacing và Max-width */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-[10px] font-bold tracking-[0.3em] text-orange-600 uppercase mb-4">
            Dịch vụ của chúng tôi
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl md:text-5xl mb-6">
            Vận chuyển xuyên quốc gia
          </h2>
          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
            Hơn 20 năm dẫn đầu trong ngành hậu cần, chúng tôi cung cấp hệ sinh thái vận tải 
            toàn diện, đảm bảo hàng hóa của bạn luôn được lưu thông an toàn và hiệu quả nhất.
          </p>
        </div>

        <div className="space-y-4">
          {/* Core Services - Card Design cải tiến */}
          <div className="grid gap-8 md:grid-cols-3">
            {coreServices.map((service) => (
              <Card
                key={service.title}
                className="group overflow-hidden border-none bg-transparent shadow-none"
              >
                <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-6">
                  <img
                    src={service.imageSrc}
                    alt={service.title}
                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </Card>
            ))}
          </div>

          {/* Sub Services - Layout Grid thông thoáng hơn */}
          <div className="rounded-[2.5rem] bg-neutral-50 p-10 md:p-16">
            <div className="grid grid-cols-1 gap-y-10 gap-x-8 md:grid-cols-2 lg:grid-cols-4">
              {subServices.map((service) => (
                <div key={service.title} className="flex flex-col gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm border border-neutral-100">
                    <service.icon className="h-6 w-6 text-orange-500" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-neutral-900 uppercase tracking-wider mb-2">
                      {service.title}
                    </h4>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA - Hiện đại hơn với Rounded-full và Shadow nhấn */}
          <div className="flex justify-center">
            <Button
              className="group rounded-[10px] bg-orange-500/90 px-8 py-6 text-base font-semibold text-white/95 shadow-md transition-all hover:bg-orange-600/90 hover:text-white hover:shadow-[0_10px_35px_rgba(249,115,22,0.45)]"
            >
              <span>Khám phá tất cả dịch vụ</span>
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}