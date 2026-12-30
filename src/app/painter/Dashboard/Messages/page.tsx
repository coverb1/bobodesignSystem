
import MessagesLayout from "@/components/painter/Dashboard/Messages/MessagesLayout";

export default function MessagesPage() {
  return (
    <div className="mx-auto max-w-[1500px] space-y-5">

      {/* PAGE HEADING */}
      <div>
        <h1 className="text-2xl font-bold text-[#171717]">
          Messages
        </h1>

        <p className="mt-2 text-sm text-[#737373]">
          Communicate with your customers and manage your conversations.
        </p>
      </div>

      {/* MESSAGES INTERFACE */}
      <MessagesLayout />

    </div>
  );
}
