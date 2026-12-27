
import Link from 'next/link';
import Navbar from '../Navabar/Navbar';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#F5F5F5]">

      {/* NAVBAR */}
      <Navbar />

      {/* PAGE HEADER */}
      <section className="bg-[#F5F5F5] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1200px]">

          {/* BREADCRUMB */}
          <div className="mb-4 flex items-center gap-2 text-xs text-[#737373]">
            <Link href="/" className="transition hover:text-[#FF6514]">
              Home
            </Link>

            <span>/</span>

            <span className="text-[#171717]">Contact Us</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-[#171717] md:text-5xl">
            Contact Us
          </h1>

          <p className="mt-4 max-w-[550px] text-sm leading-7 text-[#737373]">
            Have a project in mind? Let&#39;s talk about how we can
            bring your ideas to life.
          </p>

        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="bg-white px-5 py-14 md:py-20">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-24">

          {/* LEFT SIDE - CONTACT INFORMATION */}
          <div>

            <h2 className="max-w-[450px] text-2xl font-bold leading-tight text-[#171717] md:text-3xl">
              Need more information?
              <br />
              Get in touch with us.
            </h2>

            <p className="mt-5 max-w-[430px] text-sm leading-7 text-[#737373]">
              We are here to help you with your painting,
              building and interior design projects. Contact
              our team and let&#39;s discuss your next project.
            </p>

            {/* CONTACT DETAILS */}
            <div className="mt-10 space-y-7">

              {/* PHONE */}
              <div className="flex items-center gap-5">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center">
                  <span className="material-symbols-outlined text-[21px]">
                    call
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#171717]">
                    Phone Number
                  </h3>
                  <p className="mt-1 text-sm text-[#737373]">
                    [Your phone number]
                  </p>
                </div>

              </div>

              {/* EMAIL */}
              <div className="flex items-center gap-5">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full">
                  <span className="material-symbols-outlined text-[21px]">
                    mail
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#171717]">
                    Email Address
                  </h3>
                  <p className="mt-1 text-sm text-[#737373]">
                    [Your business email]
                  </p>
                </div>

              </div>

              {/* LOCATION */}
              <div className="flex items-center gap-5">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full">
                  <span className="material-symbols-outlined text-[21px]">
                    location_on
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#171717]">
                    Our Location
                  </h3>
                  <p className="mt-1 text-sm text-[#737373]">
                    [Your business address]
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* RIGHT SIDE - CONTACT FORM */}
          <div>

            {/* <h2 className="text-2xl font-bold text-[#171717] md:text-3xl">
              Send Message
            </h2> */}

            <p className="mt-3 max-w-[400px] text-sm leading-6 text-[#737373]">
              Please fill out the form below with your details
              and message to contact our team.
            </p>

            <form className="mt-8 space-y-5">

              {/* FIRST NAME AND LAST NAME */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <div>
                  <label
                    htmlFor="firstName"
                    className="mb-2 block text-xs font-semibold text-[#171717]"
                  >
                    First Name
                  </label>

                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    placeholder="First Name"
                    autoComplete="given-name"
                    required
                    className="h-12 w-full border border-[#E5E5E5] bg-white px-4 text-sm text-[#171717] outline-none transition placeholder:text-[#A3A3A3] focus:border-[#FF6514]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="lastName"
                    className="mb-2 block text-xs font-semibold text-[#171717]"
                  >
                    Last Name
                  </label>

                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    placeholder="Last Name"
                    autoComplete="family-name"
                    required
                    className="h-12 w-full border border-[#E5E5E5] bg-white px-4 text-sm text-[#171717] outline-none transition placeholder:text-[#A3A3A3] focus:border-[#FF6514]"
                  />
                </div>

              </div>

              {/* EMAIL */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-xs font-semibold text-[#171717]"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email address"
                  autoComplete="email"
                  required
                  className="h-12 w-full border border-[#E5E5E5] bg-white px-4 text-sm text-[#171717] outline-none transition placeholder:text-[#A3A3A3] focus:border-[#FF6514]"
                />
              </div>

              {/* PHONE */}
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-xs font-semibold text-[#171717]"
                >
                  Phone Number
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  autoComplete="tel"
                  className="h-12 w-full border border-[#E5E5E5] bg-white px-4 text-sm text-[#171717] outline-none transition placeholder:text-[#A3A3A3] focus:border-[#FF6514]"
                />
              </div>

              {/* SUBJECT */}
              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-xs font-semibold text-[#171717]"
                >
                  Subject
                </label>

                <select
                  id="subject"
                  name="subject"
                  required
                  defaultValue=""
                  className="h-12 w-full border border-[#E5E5E5] bg-white px-4 text-sm text-[#737373] outline-none transition focus:border-[#FF6514]"
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option value="painting">Painting Services</option>
                  <option value="building">Building and Construction</option>
                  <option value="interior-design">Interior Design</option>
                  <option value="fit-outs">Interior Fit-Outs</option>
                  <option value="other">Other Inquiry</option>
                </select>
              </div>

              {/* MESSAGE */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-xs font-semibold text-[#171717]"
                >
                  Your Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Write your message here..."
                  required
                  className="w-full resize-none border border-[#E5E5E5] bg-white px-4 py-4 text-sm text-[#171717] outline-none transition placeholder:text-[#A3A3A3] focus:border-[#FF6514]"
                />
              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="button"
                className="inline-flex h-12 items-center justify-center gap-3 bg-[#FF6514] px-8 text-sm font-bold text-white transition-all duration-300 hover:bg-[#DB5015]"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>
      </section>

    </main>
  );
}
