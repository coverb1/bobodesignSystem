
'use client';

import { useState } from 'react';

import ConversationList from './ConversationList';
import ChatHeader from './ChatHeader';
import ChatMessages from './ChatMessages';
import MessageInput from './MessageInput';
import { Conversation } from './types';

const initialConversations: Conversation[] = [
  {
    id: 1,
    customerName: 'John Doe',
    initials: 'JD',
    lastMessage: 'Can you give me a quotation?',
    time: '10:30 AM',
    unread: 2,
    online: true,
    messages: [
      {
        id: 1,
        text: 'Hello, I want to paint my house. How much will it cost?',
        sender: 'customer',
        time: '10:20 AM',
      },
      {
        id: 2,
        text: 'Hello John! I would be happy to help. How many rooms do you want painted?',
        sender: 'painter',
        time: '10:25 AM',
      },
      {
        id: 3,
        text: 'I have three bedrooms and a living room.',
        sender: 'customer',
        time: '10:30 AM',
      },
    ],
  },
  {
    id: 2,
    customerName: 'Sarah Miller',
    initials: 'SM',
    lastMessage: 'Thank you for the work.',
    time: 'Yesterday',
    unread: 0,
    online: false,
    messages: [
      {
        id: 1,
        text: 'Thank you for the work. The house looks beautiful!',
        sender: 'customer',
        time: 'Yesterday',
      },
      {
        id: 2,
        text: 'Thank you, Sarah! I am happy you like the results.',
        sender: 'painter',
        time: 'Yesterday',
      },
    ],
  },
  {
    id: 3,
    customerName: 'Robert Lee',
    initials: 'RL',
    lastMessage: 'Are you available tomorrow?',
    time: 'Monday',
    unread: 1,
    online: true,
    messages: [
      {
        id: 1,
        text: 'Hello, are you available tomorrow for an exterior painting job?',
        sender: 'customer',
        time: 'Monday',
      },
    ],
  },
  {
    id: 4,
    customerName: 'Mary Johnson',
    initials: 'MJ',
    lastMessage: 'I have sent you the house photos.',
    time: 'Tuesday',
    unread: 0,
    online: false,
    messages: [
      {
        id: 1,
        text: 'I have sent you the house photos.',
        sender: 'customer',
        time: 'Tuesday',
      },
    ],
  },
];

export default function MessagesLayout() {
  const [conversations, setConversations] =
    useState<Conversation[]>(initialConversations);

  const [selectedId, setSelectedId] = useState(1);

  const selectedConversation = conversations.find(
    (conversation) => conversation.id === selectedId
  );

  function handleSelect(id: number) {
    setSelectedId(id);

    setConversations((previous) =>
      previous.map((conversation) =>
        conversation.id === id
          ? { ...conversation, unread: 0 }
          : conversation
      )
    );
  }

  function handleSend(messageText: string) {
    setConversations((previous) =>
      previous.map((conversation) => {
        if (conversation.id !== selectedId) return conversation;

        const newMessage = {
          id: Date.now(),
          text: messageText,
          sender: 'painter' as const,
          time: new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
        };

        return {
          ...conversation,
          messages: [...conversation.messages, newMessage],
          lastMessage: messageText,
          time: 'Just now',
        };
      })
    );
  }

  return (
    <div className="mx-auto flex h-[calc(100vh-132px)] min-h-[500px] max-w-[1500px] overflow-hidden border border-gray-200 bg-white shadow-sm">

      {/* CUSTOMER CONVERSATIONS */}
      <div className="w-[38%] min-w-[280px] max-w-[360px]">
        <ConversationList
          conversations={conversations}
          selectedId={selectedId}
          onSelect={handleSelect}
        />
      </div>

      {/* CHAT AREA */}
      <div className="flex min-w-0 flex-1 flex-col">
        {selectedConversation ? (
          <>
            <ChatHeader conversation={selectedConversation} />

            <ChatMessages messages={selectedConversation.messages} />

            <MessageInput onSend={handleSend} />
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <span className="material-symbols-outlined text-5xl text-[#FF6514]">
              chat
            </span>

            <h2 className="mt-4 font-bold text-[#171717]">
              Select a conversation
            </h2>

            <p className="mt-2 text-sm text-[#737373]">
              Choose a customer to start chatting.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
