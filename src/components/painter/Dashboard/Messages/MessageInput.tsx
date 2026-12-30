
'use client';

import { useState, KeyboardEvent } from 'react';

type Props = {
  onSend: (message: string) => void;
};

export default function MessageInput({ onSend }: Props) {
  const [message, setMessage] = useState('');

  function handleSend() {
    const trimmedMessage = message.trim();

    if (!trimmedMessage) return;

    onSend(trimmedMessage);
    setMessage('');
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  }

  return (
    <div className="border-t border-[#E5E5E5] bg-white p-4 sm:px-6">

      <div className="border border-[#E5E5E5] p-3 transition focus-within:border-[#0074BA] focus-within:ring-1 focus-within:ring-[#0074BA]">

        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          onKeyDown={handleKeyDown}
          rows={2}
          placeholder="Write your message..."
          className="w-full resize-none bg-transparent text-sm text-[#171717] outline-none placeholder:text-[#A3A3A3]"
        />

        <div className="mt-3 flex items-center justify-between">

          {/* ATTACHMENT AND EMOJI */}
          <div className="flex items-center gap-2">
            <label
              className="flex h-9 w-9 cursor-pointer items-center justify-center text-[#737373] transition hover:bg-[#E6F2F9] hover:text-[#0074BA]"
              title="Attach a file"
            >
              <span className="material-symbols-outlined">
                attach_file
              </span>

              <input
                type="file"
                className="hidden"
                accept="image/*,.pdf,.doc,.docx"
              />
            </label>

            <button
              type="button"
              aria-label="Emoji"
              className="flex h-9 w-9 items-center justify-center text-[#737373] transition hover:bg-[#E6F2F9] hover:text-[#0074BA]"
            >
              <span className="material-symbols-outlined">
                sentiment_satisfied
              </span>
            </button>
          </div>

          {/* SEND BUTTON */}
          <button
            type="button"
            onClick={handleSend}
            disabled={!message.trim()}
            className="flex h-10 items-center gap-2 bg-[#0074BA] px-5 text-sm font-semibold text-white transition hover:bg-[#005A91] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Send

            <span className="material-symbols-outlined text-lg">
              send
            </span>
          </button>

        </div>
      </div>

      <p className="mt-2 text-[10px] text-[#A3A3A3]">
        Press Enter to send. Use Shift + Enter for a new line.
      </p>
    </div>
  );
}
