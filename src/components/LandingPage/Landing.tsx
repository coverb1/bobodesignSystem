
import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative isolate min-h-[620px] w-full overflow-hidden bg-[#F5F5F5] md:min-h-[680px]">

        {/* PHOTOSHOP BACKGROUND */}
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/edited.jpg')",
          }}
        />

        {/* LIGHT OVERLAY */}
        <div className="absolute inset-0 -z-10 bg-white/10" />

        {/* HERO CONTENT */}
        <div className="container flex min-h-[620px] items-center md:min-h-[680px]">

          <div className="max-w-[550px] py-20">

            {/* MAIN HEADING */}
            <h1 className="max-w-[550px] text-[clamp(42px,5.5vw,76px)] font-extrabold leading-[0.98] tracking-[-2px] text-[#111111]">
              EXPERTS IN
              <br />
              painting
            </h1>

            {/* DESCRIPTION */}
            <p className="mt-9 max-w-[390px] text-[15px] leading-[1.5] text-[#333333]">
              We bring color, quality and creativity to every wall.
              Discover professional painting solutions for your home
              and business.
            </p>

            {/* CALL TO ACTION */}
            <Link
              href="/services"
              className="mt-7 inline-flex h-[43px] items-center justify-center bg-[#FF6514] px-7 text-[12px] font-semibold text-white transition-all duration-300 hover:bg-[#DB5015] hover:-translate-y-1"
            >
              Discover More
            </Link>

          </div>

        </div>

        {/* MIDDLE IMAGE - PAINTING2 */}
        <div className="absolute left-[35%] top-1/2 z-10 h-[260px] w-[380px] -translate-y-1/2 overflow-hidden md:h-[320px] md:w-[480px]">
          <Image
            src="/painting2.jpg"
            alt="Professional painting"
            fill
            priority
            className="rounded-2xl object-cover"
            sizes="(max-width: 768px) 380px, 480px"
          />
        </div>
      </section>

      {/* LANDMARK PROJECTS SECTION */}
      <section className="w-full bg-white px-5 py-6 md:py-8">
        <div className="mx-auto max-w-[600px] text-center">
          <h2 className="text-[18px] font-bold leading-[1.65] tracking-[-0.3px] text-[#111111] md:text-[32px]">
            Discover Our Landmark
            <br />
            Projects
          </h2>
        </div>
      </section>
    </>
  );
}
