import {Message} from '../types/message.types';

const sampleMessages: Omit<Message, 'id' | 'timestamp'>[] = [
  {text: 'Hey! How are you doing?', sender: 'contact', type: 'text', status: 'read'},
  {text: "I'm doing great, thanks! Just finished a big project at work 🎉", sender: 'user', type: 'text', status: 'read'},
  {text: "That's awesome! Congratulations!", sender: 'contact', type: 'text', status: 'read'},
  {text: 'Thanks! It was a lot of work but totally worth it', sender: 'user', type: 'text', status: 'read'},
  {text: 'What have you been up to?', sender: 'user', type: 'text', status: 'read'},
  {text: 'Not much, just the usual. Work, gym, trying to keep up with Netflix lol', sender: 'contact', type: 'text', status: 'read'},
  {text: 'Have you seen that new series everyone is talking about?', sender: 'contact', type: 'text', status: 'read'},
  {text: 'Not yet! Is it any good?', sender: 'user', type: 'text', status: 'read'},
  {text: "It's amazing! You should definitely check it out", sender: 'contact', type: 'text', status: 'read'},
  {text: 'I will! Thanks for the recommendation', sender: 'user', type: 'text', status: 'read'},
  {
    text: 'Check out this cool photo I took!',
    sender: 'contact',
    type: 'image',
    imageUrl: 'https://picsum.photos/400/300',
    status: 'read',
  },
  {text: 'Wow! That looks incredible! Where is this?', sender: 'user', type: 'text', status: 'read'},
  {text: "It's from my trip to the mountains last weekend", sender: 'contact', type: 'text', status: 'read'},
  {text: 'The weather was perfect', sender: 'contact', type: 'text', status: 'read'},
  {text: 'Lucky you! I need a vacation too', sender: 'user', type: 'text', status: 'read'},
  {text: 'You should come next time!', sender: 'contact', type: 'text', status: 'read'},
  {text: "I'd love to! Let me know when you're planning the next trip", sender: 'user', type: 'text', status: 'read'},
  {text: 'Will do! 😊', sender: 'contact', type: 'text', status: 'read'},
  {text: 'By the way, are you free for coffee this weekend?', sender: 'contact', type: 'text', status: 'read'},
  {text: 'Sure! Saturday works for me', sender: 'user', type: 'text', status: 'delivered'},
  {text: 'Perfect! See you then', sender: 'contact', type: 'text', status: 'sent'},
  {
    text: 'This is a really long message to test how the chat bubble handles multiple lines of text. Sometimes people write really long messages that span multiple lines and we need to make sure the UI handles this gracefully without breaking the layout or causing performance issues.',
    sender: 'user',
    type: 'text',
    status: 'delivered',
  },
  {text: 'Haha yeah, good point!', sender: 'contact', type: 'text', status: 'read'},
  {
    text: 'Here is another image',
    sender: 'user',
    type: 'image',
    imageUrl: 'https://picsum.photos/400/600',
    status: 'delivered',
  },
  {text: '👍', sender: 'contact', type: 'text', status: 'read'},
];

// Generate a large dataset for performance testing
export const generateMessages = (count: number = 1000): Message[] => {
  const messages: Message[] = [];
  const now = new Date();

  for (let i = 0; i < count; i++) {
    const template = sampleMessages[i % sampleMessages.length];
    const message: Message = {
      ...template,
      id: `msg_${i}`,
      timestamp: new Date(now.getTime() - (count - i) * 60000), // Each message 1 minute apart
    };
    messages.push(message);
  }

  return messages;
};

export const MOCK_MESSAGES = generateMessages(500);
