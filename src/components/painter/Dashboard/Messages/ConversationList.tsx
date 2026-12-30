
'use client';

import { Conversation } from './types';

type Props = {
  conversations: Conversation[];
  selectedId: number;
  onSelect: (id: number) => void;
};

export default function ConversationList({
  conversations,
  selectedId,
  onSelect,
}: Props) {
  return (
    <section className="flex h-full w-full flex-col border-r border-[#E5E5E5] bg-white md:w-[340px] md:shrink-0">

      {/* HEADER */}
      <div className="border-b border-[#E5E5E5] px-5 py-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#171717]">
              Messages
            </h2>
            <p className="mt-1 text-xs text-[#737373]">
              Your customer conversations
            </p>
          </div>

          <div className="flex h-9 w-9 items-center justify-center text-[#0074BA]">
            <span className="material-symbols-outlined">
              chat
            </span>
          </div>
        </div>

        {/* SEARCH */}
        <div className="mt-5 flex h-11 items-center gap-2 border border-[#E5E5E5] px-3 transition focus-within:border-[#0074BA] focus-within:ring-1 focus-within:ring-[#0074BA]">
          <span className="material-symbols-outlined text-xl text-[#737373]">
            search
          </span>

          <input
            type="text"
            placeholder="Search customers..."
            className="w-full bg-transparent text-sm text-[#171717] outline-none placeholder:text-[#A3A3A3]"
          />
        </div>
      </div>

      {/* CONVERSATION COUNT */}
      <div className="flex items-center justify-between px-5 py-4">
        <p className="text-sm font-semibold text-[#171717]">
          All Conversations
        </p>

        <span className="bg-[#E6F2F9] px-2.5 py-1 text-xs font-bold text-[#0074BA]">
          {conversations.length}
        </span>
      </div>

      {/* CUSTOMER LIST */}
      <div className="flex-1 overflow-y-auto">
        {conversations.map((conversation) => {
          const isSelected = selectedId === conversation.id;

          return (
            <button
              key={conversation.id}
              type="button"
              onClick={() => onSelect(conversation.id)}
              className={`flex w-full items-start gap-3 border-b border-[#E5E5E5] px-5 py-4 text-left transition ${
                isSelected
                  ? 'bg-[#E6F2F9]'
                  : 'hover:bg-[#F5F5F5]'
              }`}
            >
              {/* AVATAR */}
              <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E6F2F9] font-bold text-[#0074BA]">
                {conversation.initials}

                {conversation.online && (
                  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-[#007755]" />
                )}
              </div>

              {/* CUSTOMER DETAILS */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3
                    className={`truncate text-sm ${
                      isSelected
                        ? 'font-bold text-[#171717]'
                        : 'font-semibold text-[#171717]'
                    }`}
                  >
                    {conversation.customerName}
                  </h3>

                  <span className="shrink-0 text-[10px] text-[#737373]">
                    {conversation.time}
                  </span>
                </div>

                <div className="mt-2 flex items-center justify-between gap-2">
                  <p className="truncate text-xs text-[#737373]">
                    {conversation.lastMessage}
                  </p>

                  {conversation.unread > 0 && (
                    <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-[#0074BA] px-1 text-[10px] font-bold text-white">
                      {conversation.unread}
                    </span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
