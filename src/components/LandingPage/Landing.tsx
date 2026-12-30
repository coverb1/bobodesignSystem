
import Link from 'next/link';
import Image from 'next/image';

const features = [
  {
    icon: 'format_paint',
    title: 'Interior Painting',
    description: 'Beautiful walls for your home.',
  },
  {
    icon: 'home_work',
    title: 'Exterior Painting',
    description: 'Quality painting for every building.',
  },
  {
    icon: 'brush',
    title: 'Professional Finishing',
    description: 'Clean and perfect finishing.',
  },
];

function FeatureIcon({ name }: { name: string }) {
  const icons: Record<string, React.ReactNode> = {
    format_paint: (
      <>
        <path d="M4 7h16v9H4z" />
        <path d="M8 7V4h8v3M8 16v4h8v-4" />
      </>
    ),
    home_work: (
      <>
        <path d="m3 11 9-8 9 8" />
        <path d="M5 10v11h14V10M9 21v-7h6v7" />
      </>
    ),
    brush: (
      <>
        <path d="m14 6 4 4L8 20l-4-1 1-4z" />
        <path d="m14 6 3-3 4 4-3 3" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-9 w-9 shrink-0"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

export default function Hero() {
  return (
    <>
      {/* FULL WIDTH HERO SECTION */}
      <section className="relative isolate min-h-[650px] w-full overflow-hidden bg-white md:min-h-[700px]">

        {/* FULL PAINTING IMAGE - RIGHT SIDE */}
        <div className="absolute right-0 top-0 z-0 h-full w-full lg:w-[62%]">
          <Image
            src="/paintingimag.png"
            alt="Professional painter holding a painting roller"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 62vw"
            className="object-contain object-center lg:object-right"
          />
        </div>

        {/* LEFT SIDE WHITE GRADIENT */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-white via-white/95 to-transparent pointer-events-none" />

        {/* HERO CONTENT */}
        <div className="container relative z-10 flex min-h-[650px] flex-col justify-between py-16 md:min-h-[700px] md:py-20">

          {/* LEFT CONTENT */}
          <div className="max-w-[560px]">

            {/* BRAND LABEL */}
            
            {/* MAIN HEADING */}
            <h1 className="text-[clamp(44px,5.5vw,76px)] font-extrabold leading-[1.02] tracking-[-2.5px] text-[#171717]">
              PROFESSIONAL
              <br />

              <span className="text-[#0074BA]">
                PAINTING
              </span>

              <br />
              SERVICES
            </h1>

            {/* DESCRIPTION */}
            <p className="mt-7 max-w-[390px] text-[15px] leading-[1.8] text-[#333333]">
              Transform your spaces with skilled painters.
              Discover quality painting services for your
              home, office and business.
            </p>

            {/* CALL TO ACTION */}
            <Link
              href="/services"
              className="mt-8 inline-flex h-[48px] items-center gap-5 rounded-full bg-[#007755] px-8 text-[13px] font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#005B40]"
            >
              Discover Our Services
              <span className="text-xl">→</span>
            </Link>

          </div>

          {/* BOTTOM SERVICE FEATURES */}
          <div className="mt-14 grid max-w-[680px] grid-cols-1 gap-6 sm:grid-cols-3">

            {features.map((feature) => (
              <div
                key={feature.title}
                className="flex items-center gap-3"
              >

                {/* ICON */}
                <div className="shrink-0 text-[#007755]">
                  <FeatureIcon name={feature.icon} />
                </div>

                {/* FEATURE TEXT */}
                <div className="min-w-0">

                  <h3 className="text-[13px] font-bold leading-tight text-[#171717]">
                    {feature.title}
                  </h3>

                  <p className="mt-1 text-[11px] leading-[1.5] text-[#737373]">
                    {feature.description}
                  </p>

                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* LANDMARK PROJECTS SECTION */}
      <section className="w-full bg-white px-5 py-8 md:py-10">

        <div className="mx-auto max-w-[600px] text-center">

          <h2 className="text-[22px] font-bold leading-[1.5] tracking-[-0.5px] text-[#171717] md:text-[32px]">
            Discover Our Landmark
            <br />
            Projects
          </h2>

        </div>

      </section>
    </>
  );
}
