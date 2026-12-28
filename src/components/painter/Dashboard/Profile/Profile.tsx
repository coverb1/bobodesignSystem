
'use client';

const profile = {
  firstName: 'Your First Name',
  lastName: 'Your Last Name',
  email: 'your@email.com',
  phone: '+250 7XX XXX XXX',
  dateOfBirth: 'Not added yet',
  role: 'Painter',
  country: 'Rwanda',
  city: 'Kigali',
  district: 'Not added yet',
  sector: 'Not added yet',
};

function MaterialIcon({ name }: { name: string }) {
  return (
    <span className="material-symbols-outlined">
      {name}
    </span>
  );
}

function Detail({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-[#737373]">{label}</p>
      <p className="break-words text-sm font-semibold text-[#171717]">
        {value}
      </p>
    </div>
  );
}

function SectionHeader({
  title,
}: {
  title: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-gray-100 pb-4">
      <h2 className="text-base font-bold text-[#171717]">{title}</h2>

      <button
        type="button"
        className="flex h-9 items-center gap-2 bg-[#FF6514] px-4 text-xs font-semibold text-white transition hover:bg-[#DB5015]"
      >
        <MaterialIcon name="edit" />
        Edit
      </button>
    </div>
  );
}

export default function MyProfile() {
  return (
    <div className="mx-auto max-w-[1400px] space-y-6">

      {/* PAGE TITLE */}
      <div>
        <h1 className="text-2xl font-bold text-[#171717]">
          My Profile
        </h1>
        <p className="mt-1 text-sm text-[#737373]">
          Manage your personal and professional information.
        </p>
      </div>

      {/* PROFILE SUMMARY */}
      <section className="flex flex-col gap-5 border border-gray-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">

        <div className="flex items-center gap-4">
          {/* PROFILE IMAGE */}
          <div className="flex h-[76px] w-[76px] shrink-0 items-center justify-center bg-[#FFF0E8] text-[#FF6514]">
            <MaterialIcon name="person" />
          </div>

          {/* PROFILE NAME */}
          <div>
            <h2 className="text-lg font-bold text-[#171717]">
              {profile.firstName} {profile.lastName}
            </h2>

            <p className="mt-1 text-sm text-[#737373]">
              Professional Painter
            </p>

            <div className="mt-2 flex items-center gap-2 text-xs text-[#737373]">
              <MaterialIcon name="location_on" />
              {profile.city}, {profile.country}
            </div>
          </div>
        </div>

        <button
          type="button"
          className="flex h-10 items-center justify-center gap-2 self-start border border-gray-200 px-5 text-sm font-semibold text-[#171717] transition hover:border-[#FF6514] hover:text-[#FF6514] sm:self-center"
        >
          <MaterialIcon name="edit" />
          Edit Profile
        </button>
      </section>

      {/* PERSONAL INFORMATION */}
      <section className="border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <SectionHeader title="Personal Information" />

        <div className="grid grid-cols-1 gap-x-8 gap-y-7 pt-6 sm:grid-cols-2 lg:grid-cols-3">
          <Detail
            label="First Name"
            value={profile.firstName}
          />

          <Detail
            label="Last Name"
            value={profile.lastName}
          />

          <Detail
            label="Date of Birth"
            value={profile.dateOfBirth}
          />

          <Detail
            label="Email Address"
            value={profile.email}
          />

          <Detail
            label="Phone Number"
            value={profile.phone}
          />

          <Detail
            label="User Role"
            value={profile.role}
          />
        </div>
      </section>

      {/* ADDRESS INFORMATION */}
      <section className="border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <SectionHeader title="Address Information" />

        <div className="grid grid-cols-1 gap-x-8 gap-y-7 pt-6 sm:grid-cols-2 lg:grid-cols-3">
          <Detail
            label="Country"
            value={profile.country}
          />

          <Detail
            label="City"
            value={profile.city}
          />

          <Detail
            label="District"
            value={profile.district}
          />

          <Detail
            label="Sector"
            value={profile.sector}
          />
        </div>
      </section>

      {/* PROFESSIONAL INFORMATION */}
      <section className="border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <SectionHeader title="Professional Information" />

        <div className="grid grid-cols-1 gap-x-8 gap-y-7 pt-6 sm:grid-cols-2 lg:grid-cols-3">
          <Detail
            label="Professional Title"
            value="Professional Painter"
          />

          <Detail
            label="Years of Experience"
            value="Not added yet"
          />

          <Detail
            label="Business Name"
            value="Not added yet"
          />
        </div>

        <div className="mt-7 border-t border-gray-100 pt-5">
          <p className="mb-2 text-xs font-medium text-[#737373]">
            About Me
          </p>
          <p className="text-sm leading-7 text-[#171717]">
            Add a short description about your painting experience,
            professional skills and the quality of work you provide.
          </p>
        </div>
      </section>

    </div>
  );
}
