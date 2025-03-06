'use client';

import { ChatCompletionMessageParam } from 'openai/resources/chat/completions';
import { FC } from 'react';
import { getMessageContent } from '../utils';
import React from 'react';

const Message: FC<{ message: ChatCompletionMessageParam }> = ({ message }) => {
  const content = getMessageContent(message.content);

  return (
    <div>
      {message.role === 'assistant' && (
        <div className='chat chat-start'>
          <div className='chat-bubble chat-bubble-primary'>
            {content.isText && content.formattedContent ? (
              content.formattedContent.map((item, i, arr) => {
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
              })
            ) : (
              <p>Content not available in text format</p>
            )}
          </div>
        </div>
      )}
      {message.role === 'user' && (
        <div className='chat chat-end'>
          <div className='chat-bubble chat-bubble-secondary'>
            {content.isText
              ? content.rawContent
              : 'Content not available in text format'}
          </div>
        </div>
      )}
    </div>
  );
};

export default Message;
