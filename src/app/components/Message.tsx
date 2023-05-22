import { ChatCompletionRequestMessage } from 'openai';
import { FC } from 'react';
import { formatContent } from '../utils';
import React from 'react';

const Message: FC<{ message: ChatCompletionRequestMessage }> = ({
  message
}) => {
  return (
    <div>
      {message.role === 'assistant' && (
        <div className='chat chat-start'>
          <div className='chat-bubble chat-bubble-primary'>
            {formatContent(message.content).map((item, i, arr) => {
              switch (item.type) {
                case 'paragraph':
                  return (
                    <React.Fragment key={i}>
                      <p>{item.content}</p>
                      {i < arr.length - 1 && <br />}
                    </React.Fragment>
                  );
                case 'numberedList':
                  return (
                    <React.Fragment key={i}>
                      <li className='list-none'>{item.content}</li>
                      {i < arr.length - 1 && <br />}
                    </React.Fragment>
                  );
                case 'bulletedList':
                  return (
                    <React.Fragment key={i}>
                      <li className='list-none'>{item.content}</li>
                      {i < arr.length - 1 && <br />}
                    </React.Fragment>
                  );
                default:
                  return null;
              }
            })}
          </div>
        </div>
      )}
      {message.role === 'user' && (
        <div className='chat chat-end'>
          <div className='chat-bubble chat-bubble-secondary'>
            {message.content}
          </div>
        </div>
      )}
    </div>
  );
};

export default Message;
