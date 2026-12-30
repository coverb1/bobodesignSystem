
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';

const projects = [
  {
    category: 'BUILDING',
    title: 'Interior Design And Fit-Outs',
    description: 'Building modern spaces with quality finishes.',
    image: '/painting2.jpg',
  },
  {
    category: 'BUILDING',
    title: 'Modern Residential Projects',
    description: 'Quality construction for modern living.',
    image: '/painting2.jpg',
  },
  {
    category: 'BUILDING',
    title: 'Exterior Painting And Finishing',
    description: 'Professional painting and finishing solutions.',
    image: '/painting2.jpg',
  },
  {
    category: 'BUILDING',
    title: 'Commercial Building Projects',
    description: 'Creating professional commercial spaces.',
    image: '/painting2.jpg',
  },
];

export default function ProjectCards() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -550 : 550,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="bg-white py-12 md:py-16 lg:py-20">
      {/* PROJECT SCROLL CONTAINER */}
      <div className="relative w-full">

        {/* LEFT ARROW */}
        <button
          onClick={() => scroll('left')}
          aria-label="Scroll projects left"
          className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#171717] shadow-lg transition-all duration-300 hover:bg-[#0074BA] hover:text-white md:left-6"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        {/* RIGHT ARROW */}
        <button
          onClick={() => scroll('right')}
          aria-label="Scroll projects right"
          className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#171717] shadow-lg transition-all duration-300 hover:bg-[#0074BA] hover:text-white md:right-6"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>

        {/* HORIZONTAL PROJECT CARDS */}
        <div
          ref={scrollRef}
          className="scrollbar-hide w-full overflow-x-auto px-5 pb-5 scroll-smooth"
        >
          <div className="flex w-max gap-6">

            {projects.map((project, index) => (
              <Link
                href="/projects"
                key={index}
                className="group relative block h-[280px] w-[320px] flex-none overflow-hidden bg-[#222222] shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl sm:h-[300px] sm:w-[420px] md:h-[320px] md:w-[520px]"
              >

                {/* PROJECT IMAGE */}
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 640px) 320px, (max-width: 768px) 420px, 520px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* DARK OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

                {/* CARD TEXT */}
                <div className="absolute bottom-0 left-0 z-10 w-full p-6 md:p-8">

                  <span className="inline-flex bg-[#0074BA] px-4 py-2 text-[10px] font-bold tracking-wide text-white">
                    {project.category}
                  </span>

                  <h3 className="mt-4 text-[18px] font-bold leading-snug text-white md:text-[21px]">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-[12px] text-white/80">
                    {project.description}
                  </p>

                </div>
              </Link>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}
