
'use client';

import Link from 'next/link';

export default function PersonalInformationPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#171717] px-5 py-12">

      {/* BACKGROUND */}
      <div
        className="fixed inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/edited.jpg')" }}
      />
      <div className="fixed inset-0 bg-black/55" />

      {/* BACK BUTTON */}
      <Link
        href="/AccountType"
        className="fixed left-6 top-6 z-30 flex h-10 w-10 items-center justify-center border border-white/30 text-white transition hover:bg-[#FF6514]"
      >
        ←
      </Link>

      {/* LEFT SIDE */}
      <div className="relative z-10 hidden min-h-screen w-1/2 items-center justify-center lg:flex">
        <div className="absolute inset-y-[12%] right-0 w-[2px] bg-white/80" />

        <div className="max-w-[430px] px-10 text-white">
          <Link href="/" className="text-4xl font-extrabold">
            BOBO DESIGN HUB
          </Link>

          <div className="mt-8 h-1 w-20 bg-[#FF6514]" />

          <h1 className="mt-8 text-4xl font-bold leading-tight">
            Grow Your
            <br />
            Painting Business.
          </h1>

          <p className="mt-5 text-sm leading-7 text-white/80">
            Join BOBO DESIGN HUB as a professional.
            Showcase your skills and connect with customers.
          </p>
        </div>
      </div>

      {/* FORM */}
      <div className="relative z-10 flex w-full items-center justify-center lg:w-1/2">
        <div className="w-full max-w-[480px] border border-white/15 bg-black/45 p-7 text-white shadow-2xl backdrop-blur-md sm:p-9">

          <Link href="/" className="mb-7 inline-block text-xl font-extrabold lg:hidden">
            BOBO <span className="text-[#FF6514]">DESIGN HUB</span>
          </Link>

          {/* <span className="bg-[#FF6514] px-3 py-1 text-[10px] font-bold text-white">
            PROFESSIONAL ACCOUNT
          </span> */}

          <h2 className="mt-5 text-3xl text-white font-bold">Personal Information</h2>

          <p className="mt-2 text-sm text-white/65">
            Step 1 of 3 — Tell us about yourself.
          </p>

          <div className="mt-6 flex gap-2">
            <div className="h-1.5 flex-1 bg-[#FF6514]" />
            <div className="h-1.5 flex-1 bg-white/20" />
            <div className="h-1.5 flex-1 bg-white/20" />
          </div>

          <form action="/signup/painter/professional" className="mt-7 space-y-4">

            <div>
              <label htmlFor="fullName" className="mb-2 block text-xs font-medium">Full Name</label>
              <input id="fullName" name="fullName" type="text" placeholder="Enter your full name" required className="h-11 w-full bg-white px-4 text-sm text-[#171717] outline-none focus:border-[#FF6514]" />
            </div>

            <div>
              <label htmlFor="businessName" className="mb-2 block text-xs font-medium">
                Business / Professional Name (Optional)
              </label>
              <input id="businessName" name="businessName" type="text" placeholder="Enter your business name" className="h-11 w-full bg-white px-4 text-sm text-[#171717] outline-none focus:border-[#FF6514]" />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-xs font-medium">Email Address</label>
              <input id="email" name="email" type="email" placeholder="Enter your email" required className="h-11 w-full bg-white px-4 text-sm text-[#171717] outline-none focus:border-[#FF6514]" />
            </div>

            <div>
              <label htmlFor="phone" className="mb-2 block text-xs font-medium">Phone Number</label>
              <input id="phone" name="phone" type="tel" placeholder="Enter your phone number" required className="h-11 w-full bg-white px-4 text-sm text-[#171717] outline-none focus:border-[#FF6514]" />
            </div>

            <div>
              <label htmlFor="location" className="mb-2 block text-xs font-medium">Location</label>
              <input id="location" name="location" type="text" placeholder="Enter your district or city" required className="h-11 w-full bg-white px-4 text-sm text-[#171717] outline-none focus:border-[#FF6514]" />
            </div>

            <div>
              <label htmlFor="profileImage" className="mb-2 block text-xs font-medium">Profile Photograph (Optional)</label>
              <input id="profileImage" name="profileImage" type="file" accept="image/*" className="w-full bg-white p-2 text-xs text-[#171717]" />
            </div>
<Link href="/painter/auth/Register/ServicesOfferd">
            <button type="submit" className="flex h-12 w-full items-center justify-center bg-[#FF6514] text-sm font-bold text-white transition hover:bg-[#DB5015]">
              Continue 
            </button>
            </Link>
          </form>

          <p className="mt-7 text-center text-xs text-white/70">
            Already have an account? <Link href="/auth/Login" className="font-bold text-[#FF6514]">Login here</Link>
          </p>

        </div>
      </div>
    </main>
  );
}
