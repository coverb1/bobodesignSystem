
import Link from 'next/link';

const requests = [
  {
    id: 'REQ-001',
    customer: 'John Doe',
    service: 'Interior House Painting',
    location: 'Gasabo, Kigali',
    date: '28 Dec 2026',
    status: 'Pending',
  },
  {
    id: 'REQ-002',
    customer: 'Sarah Miller',
    service: 'Exterior Wall Painting',
    location: 'Kicukiro, Kigali',
    date: '27 Dec 2026',
    status: 'Accepted',
  },
  {
    id: 'REQ-003',
    customer: 'Robert Lee',
    service: 'Decorative Painting',
    location: 'Nyarugenge, Kigali',
    date: '26 Dec 2026',
    status: 'Pending',
  },
];

export default function RecentRequests() {
  return (
    <section className="border border-gray-200 bg-white">

      {/* HEADER */}
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-5">
        <div>
          <h2 className="text-lg font-bold text-[#171717]">
            Recent Customer Requests
          </h2>

          <p className="mt-1 text-xs text-[#737373]">
            Latest requests from your customers
          </p>
        </div>

        <Link
          href="/painter/dashboard/requests"
          className="flex items-center gap-1 text-sm font-semibold text-[#FF6514] transition hover:text-[#DB5015]"
        >
          View All

          <span className="material-symbols-outlined text-lg">
            arrow_forward
          </span>
        </Link>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] text-left">
          <thead className="bg-gray-50">
            <tr className="text-xs text-[#737373]">
              <th className="px-5 py-4 font-semibold">Customer</th>
              <th className="px-5 py-4 font-semibold">Service</th>
              <th className="px-5 py-4 font-semibold">Location</th>
              <th className="px-5 py-4 font-semibold">Date</th>
              <th className="px-5 py-4 font-semibold">Status</th>
            </tr>
          </thead>

          <tbody>
            {requests.map((request) => (
              <tr
                key={request.id}
                className="border-t border-gray-100 text-sm"
              >
                <td className="px-5 py-4 font-semibold text-[#171717]">
                  {request.customer}
                </td>

                <td className="px-5 py-4 text-[#737373]">
                  {request.service}
                </td>

                <td className="px-5 py-4 text-[#737373]">
                  {request.location}
                </td>

                <td className="px-5 py-4 text-[#737373]">
                  {request.date}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`px-3 py-1 text-xs font-semibold ${
                      request.status === 'Accepted'
                        ? ' text-green-700'
                        : ' text-[#DB5015]'
                    }`}
                  >
                    {request.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
