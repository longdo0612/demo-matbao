import { Marquee } from "@/components/ui/marquee"

const partners = [
  {
    src: "https://8324.matbao.website/wp-content/uploads/2024/12/logo-fedex.png",
    alt: "FedEx",
  },
  {
    src: "https://8324.matbao.website/wp-content/uploads/2024/12/logo-walmart.png",
    alt: "Walmart",
  },
  {
    src: "https://8324.matbao.website/wp-content/uploads/2024/12/logo-pepsico.png",
    alt: "Pepsico",
  },
  {
    src: "https://8324.matbao.website/wp-content/uploads/2024/12/logo-ford.png",
    alt: "Ford",
  },
  {
    src: "https://8324.matbao.website/wp-content/uploads/2024/12/logo-exxon.png",
    alt: "Exxon",
  },
]

export function LogoMarquee() {
  return (
    <section className="w-full py-8 sm:py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 sm:px-6 lg:px-8">
        {/* Eyebrow heading */}
        <div className="pb-6 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Được tin dùng bởi
          </p>
        </div>

        {/* Marquee with fade edges */}
        <div className="relative w-full">
          {/* Fade masks */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent" />

          <Marquee
            pauseOnHover
            className="relative w-full [--duration:30s]"
          >
            {partners.map((partner) => (
              <div
                key={partner.src}
                className="flex items-center justify-center px-8"
              >
                <img
                  src={partner.src}
                  alt={partner.alt}
                  loading="lazy"
                  className="h-8 w-auto select-none filter grayscale brightness-75 opacity-40 transition duration-300 ease-out hover:grayscale-0 hover:brightness-100 hover:opacity-100"
                />
              </div>
            ))}
          </Marquee>
        </div>

        {/* Subtle separator below marquee */}
        <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-neutral-200 to-transparent" />
      </div>
    </section>
  )
}
