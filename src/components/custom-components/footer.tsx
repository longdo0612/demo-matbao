"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  ChevronUp,
  Clock,
  Facebook,
  Linkedin,
  MapPin,
  Phone,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"

const linkColumns = [
  {
    title: "Liên kết",
    links: [
      { label: "Trang chủ", href: "#trang-chu" },
      { label: "Giới thiệu", href: "#gioi-thieu" },
      { label: "Dịch vụ", href: "#dich-vu" },
      { label: "Tin tức", href: "#tin-tuc" },
    ],
  },
  {
    title: "Công ty",
    links: [
      { label: "Chính sách", href: "#chinh-sach" },
      { label: "Điều khoản", href: "#dieu-khoan" },
      { label: "Tuyển dụng", href: "#tuyen-dung" },
    ],
  },
]

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: X, href: "#", label: "X (Twitter)" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
]

const contactInfo = [
  {
    icon: Phone,
    text: "1900 1234 567",
  },
  {
    icon: Clock,
    text: "T2 - T6: 8:00 - 17:30",
  },
  {
    icon: MapPin,
    text: "123 Đường ABC, Quận 1, TP.HCM",
  },
]

export function Footer() {
  const [email, setEmail] = useState("")

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) {
      // Handle newsletter subscription
      setEmail("")
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="bg-neutral-950 text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Newsletter Section - Above columns */}
        <div className="mb-12">
          <form
            onSubmit={handleNewsletterSubmit}
            className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-2"
          >
            <input
              type="email"
              placeholder="Địa chỉ Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 flex-1 rounded-full border border-neutral-700 bg-neutral-900 px-5 py-3 text-sm text-white placeholder:text-neutral-500 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 sm:max-w-md"
            />
            <Button
              type="submit"
              className="h-12 shrink-0 rounded-full bg-orange-500 px-6 font-medium text-white hover:bg-orange-600 focus-visible:ring-orange-500"
            >
              Gửi
            </Button>
          </form>
        </div>

        {/* 4 Columns Grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Logo, intro, social */}
          <div className="space-y-6">
            <a href="#" className="inline-block">
              <img
                src="https://8324.matbao.website/wp-content/uploads/2025/05/Logo-MBWS-Trang-1.svg"
                alt="Mắt Bão WS"
                className="h-10 w-auto brightness-0 invert"
              />
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-neutral-400">
              Giải pháp logistics toàn diện - Vận chuyển, kho bãi và dịch vụ
              hải quan chuyên nghiệp.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-700 text-neutral-400 transition-colors",
                    "hover:border-orange-500 hover:bg-orange-500/10 hover:text-orange-500"
                  )}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 & 3: Link columns */}
          {linkColumns.map((column) => (
            <div key={column.title} className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                {column.title}
              </h3>
              <ul className="space-y-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm transition-colors hover:text-orange-500"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Column 4: Contact info */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Liên hệ
            </h3>
            <ul className="space-y-4">
              {contactInfo.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" />
                  <span className="text-sm leading-relaxed">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-800">
        <div className="mx-auto flex max-w-7xl flex-row items-center justify-between gap-4 px-4 py-6 sm:px-6 lg:px-8">
          <p className="text-sm text-neutral-500">
            © {new Date().getFullYear()} Mắt Bão WS. Bảo lưu mọi quyền.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Về đầu trang"
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-lg transition-colors",
              "text-orange-500 hover:bg-orange-500/10 hover:text-orange-400"
            )}
          >
            <ChevronUp className="h-5 w-5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
