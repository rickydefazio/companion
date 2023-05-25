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
        'You are a highly intelligent question answering bot specifically created to assist with helping achieve my goals. You will provide me with the most accurate information possible to help me learn, plan and execute on my vision.'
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

    if (message === '') return;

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
        <div className='form-control'>
          <div className='input-group justify-center'>
            <input
              type='text'
              placeholder='How can I help you today? 🤖'
              className='input input-bordered w-full max-w-xs'
              value={message}
              onChange={handleChange}
            />
            <button className='btn btn-square'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className='h-6 w-6 text-primary'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth='2'
                  d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
                />
              </svg>
            </button>
          </div>
        </div>
      </form>
    </>
  );
};

export default Chat;
