export type Message = {
  id: number;
  text: string;
  sender: 'painter' | 'customer';
  time: string;
};

export type Conversation = {
  id: number;
  customerName: string;
  initials: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  messages: Message[];
};
