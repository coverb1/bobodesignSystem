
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
    <section className="border border-[#E5E5E5] bg-white">

      {/* HEADER */}
      <div className="flex items-center justify-between border-b border-[#E5E5E5] px-5 py-5">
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
          className="flex items-center gap-1 text-sm font-semibold text-[#0074BA] transition hover:text-[#005A91]"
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
          <thead className="bg-[#F5F5F5]">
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
                className="border-t border-[#E5E5E5] text-sm transition hover:bg-[#F5F5F5]"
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
                    className={`inline-flex px-3 py-1 text-xs font-semibold ${
                      request.status === 'Accepted'
                        ? 'bg-[#E6F2ED] text-[#007755]'
                        : 'bg-[#FBF5D9] text-[#B99A00]'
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
