
const statistics = [
  {
    title: 'Total Requests',
    value: '12',
    description: 'All customer requests',
    icon: 'assignment',
  },
  {
    title: 'Active Bookings',
    value: '5',
    description: 'Current painting jobs',
    icon: 'calendar_month',
  },
  {
    title: 'Portfolio Projects',
    value: '8',
    description: 'Projects uploaded',
    icon: 'photo_library',
  },
  {
    title: 'Average Rating',
    value: '4.8',
    description: 'From customer reviews',
    icon: 'star',
  },
];

export default function DashboardCards() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {statistics.map((item) => (
        <div
          key={item.title}
          className="border border-gray-200 bg-white p-5 transition cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-[#737373]">
              {item.title}
            </p>

            <div className="flex h-10 w-10 items-center justify-center ">
              <span className="material-symbols-outlined text-[22px]">
                {item.icon}
              </span>
            </div>
          </div>

          <h3 className="mt-5 text-3xl font-bold text-[#171717]">
            {item.value}
          </h3>

          <p className="mt-2 text-xs text-[#737373]">
            {item.description}
          </p>
        </div>
      ))}
    </div>
  );
}
