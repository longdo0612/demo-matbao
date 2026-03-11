"use client"

import { ArrowRight, Facebook, Linkedin, Twitter } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

const teamMembers = [
  {
    imageSrc: "https://8324.matbao.website/wp-content/uploads/2024/12/mbws-avatar-2.jpg",
    name: "Mr. Hưng",
    title: "Nhà sáng lập",
  },
  {
    imageSrc: "https://8324.matbao.website/wp-content/uploads/2024/12/mbws-avatar-4.jpg",
    name: "Mr. Vỹ",
    title: "Giám đốc",
  },
  {
    imageSrc: "https://8324.matbao.website/wp-content/uploads/2024/12/mbws-avatar-6.jpg",
    name: "Mr. Văn",
    title: "Quản lý",
  },
  {
    imageSrc: "https://8324.matbao.website/wp-content/uploads/2024/12/mbws-avatar-8.jpg",
    name: "Mr. Kiên",
    title: "Vận hành",
  },
]

const socialIcons = [
  { Icon: Linkedin, href: "#", label: "LinkedIn" },
  { Icon: Twitter, href: "#", label: "Twitter" },
  { Icon: Facebook, href: "#", label: "Facebook" },
]

export function OurTeam() {
  return (
    <section className="w-full bg-orange-50/60 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header + CTA - Song song */}
        <div className="mb-16 flex flex-col items-center justify-between gap-6 md:flex-row md:items-end md:text-left">
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <span className="mb-4 text-[10px] font-bold uppercase tracking-[0.3em] text-orange-600">
              Đội ngũ chuyên nghiệp
            </span>
            <h2 className="max-w-xl text-2xl font-bold tracking-tight text-neutral-900 md:text-3xl">
              Các chuyên gia tận tâm của chúng tôi
            </h2>
          </div>
          <Button
            variant="outline"
            size="lg"
            className="group/btn cursor-pointer shrink-0 rounded-[10px] border-orange-500 px-8 py-6 text-base font-semibold text-orange-600 transition-all hover:border-orange-600 hover:bg-orange-50 hover:text-orange-700"
          >
            <span>VỀ CHÚNG TÔI</span>
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover/btn:translate-x-1" />
          </Button>
        </div>

        {/* Expert Cards Grid */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {teamMembers.map((member) => (
            <Card
              key={member.name}
              className="group overflow-hidden border-none bg-transparent p-0 shadow-none"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[3/4]">
                <img
                  src={member.imageSrc}
                  alt={member.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Hover overlay + social icons */}
                <div className="absolute inset-0 flex items-end justify-end p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="absolute inset-0 bg-black/30" aria-hidden />
                  <div className="relative z-10 flex gap-3">
                    {socialIcons.map(({ Icon, href, label }) => (
                      <a
                        key={label}
                        href={href}
                        aria-label={label}
                        className="rounded-full p-2 text-white/90 transition-colors hover:text-white"
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.5} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-5 space-y-1 pb-[5px] text-center transition-transform duration-300 group-hover:scale-[1.02]">
                <h3 className="text-lg font-bold text-neutral-900">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.title}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
