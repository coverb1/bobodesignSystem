
import { Conversation } from './types';

type Props = {
  conversation: Conversation;
};

export default function ChatHeader({ conversation }: Props) {
  return (
    <header className="flex min-h-[76px] items-center justify-between gap-3 border-b border-[#E5E5E5] bg-white px-4 sm:px-6">

      <div className="flex min-w-0 items-center gap-3">
        <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E6F2F9] font-bold text-[#0074BA]">
          {conversation.initials}

          {conversation.online && (
            <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-[#007755]" />
          )}
        </div>

        <div className="min-w-0">
          <h2 className="truncate text-sm font-bold text-[#171717]">
            {conversation.customerName}
          </h2>

          <p className="mt-1 flex items-center gap-1 text-xs text-[#737373]">
            <span
              className={`h-2 w-2 rounded-full ${
                conversation.online
                  ? 'bg-[#007755]'
                  : 'bg-[#737373]'
              }`}
            />

            {conversation.online ? 'Online' : 'Offline'}
          </p>
        </div>
      </div>

      {/* CHAT ACTIONS */}
      <div className="flex items-center gap-1 sm:gap-3">
        <button
          type="button"
          aria-label="Search conversation"
          className="flex h-9 w-9 items-center justify-center text-[#737373] transition hover:bg-[#E6F2F9] hover:text-[#0074BA]"
        >
          <span className="material-symbols-outlined">
            search
          </span>
        </button>

        <button
          type="button"
          aria-label="View customer information"
          className="flex h-9 w-9 items-center justify-center text-[#737373] transition hover:bg-[#E6F2F9] hover:text-[#0074BA]"
        >
          <span className="material-symbols-outlined">
            person
          </span>
        </button>

        <button
          type="button"
          aria-label="More options"
          className="flex h-9 w-9 items-center justify-center text-[#737373] transition hover:bg-[#E6F2F9] hover:text-[#0074BA]"
        >
          <span className="material-symbols-outlined">
            more_vert
          </span>
        </button>
      </div>
    </header>
  );
}
