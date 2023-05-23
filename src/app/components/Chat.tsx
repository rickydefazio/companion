'use client';

import {
  FC,
  FormEvent,
  useState,
  useCallback,
  useRef,
  useEffect,
  ChangeEvent
} from 'react';
import {
  ChatCompletionRequestMessage,
  ChatCompletionRequestMessageRoleEnum
} from 'openai';
import Message from './Message';
import { generateChat } from '../utils';

const Chat: FC = () => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState<ChatCompletionRequestMessage[]>([
    {
      role: ChatCompletionRequestMessageRoleEnum.System,
      content:
        'I am a highly intelligent question answering bot specifically created to assist with helping you achieve your goals. I will provide you with the most accurate information possible to help you learn, plan and execute on your vision.'
    }
  ]);

  const messagesEndRef = useRef<null | HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [chat]);

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => setMessage(e.target.value),
    []
  );

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const userMessage: ChatCompletionRequestMessage = {
      role: ChatCompletionRequestMessageRoleEnum.User,
      content: message
    };
    const updatedChat = [...chat, userMessage];

    setLoading(true);
    const response = await generateChat(updatedChat);

    if (response) {
      const aiMessage: ChatCompletionRequestMessage = {
        role: ChatCompletionRequestMessageRoleEnum.Assistant,
        content: response
      };
      setChat([...updatedChat, aiMessage]);
      setMessage('');
      setLoading(false);
    }
  };

  return (
    <>
      <div className='max-h-96 overflow-auto'>
        {chat.map((message, index) => (
          <Message key={index} message={message} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {loading && <progress className='progress w-56'></progress>}

      <form onSubmit={onSubmit} className='pt-5'>
        <input
          type='text'
          placeholder='How can I help you today? 🚀'
          className='input input-bordered w-full max-w-xs'
          value={message}
          onChange={handleChange}
        />
      </form>
    </>
  );
};

export default Chat;
