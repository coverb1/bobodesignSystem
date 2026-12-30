
import { Message } from './types';

type Props = {
  messages: Message[];
};

export default function ChatMessages({ messages }: Props) {
  return (
    <div className="flex-1 space-y-5 overflow-y-auto bg-[#F5F5F5] px-4 py-6 sm:px-6">

      <div className="flex justify-center">
        <span className="bg-white px-4 py-2 text-[11px] text-[#737373]">
          Today
        </span>
      </div>

      {messages.map((message) => {
        const isPainter = message.sender === 'painter';

        return (
          <div
            key={message.id}
            className={`flex ${isPainter ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`flex max-w-[85%] flex-col ${
                isPainter ? 'items-end' : 'items-start'
              }`}
            >

              <div
                className={`px-4 py-3 text-sm leading-6 ${
                  isPainter
                    ? 'rounded-2xl rounded-br-sm bg-[#0074BA] text-white'
                    : 'rounded-2xl rounded-bl-sm border border-[#E5E5E5] bg-white text-[#171717]'
                }`}
              >
                {message.text}
              </div>

              <span className="mt-2 text-[10px] text-[#737373]">
                {message.time}

                {isPainter && (
                  <span className="ml-2 material-symbols-outlined align-middle text-[14px] text-[#0074BA]">
                    done_all
                  </span>
                )}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
