import OpenAI from 'openai';
import { ChatCompletionMessageParam } from 'openai/resources/chat/completions';

const OPENAI_API_KEY = process.env.NEXT_PUBLIC_OPENAI_API_KEY;

const openai = new OpenAI({
  apiKey: OPENAI_API_KEY || '',
  dangerouslyAllowBrowser: true // for browser compatibility
});

interface FormattedItem {
  type: 'paragraph' | 'numberedList' | 'bulletedList';
  content: string;
}

export function formatContent(content: string): FormattedItem[] {
  const lines = content.split('\n');

  const formattedContent: FormattedItem[] = lines.map(line => {
    if (/^\d+\.\s/.test(line)) {
      return { type: 'numberedList', content: line };
    } else if (/^•\s/.test(line)) {
      return { type: 'bulletedList', content: line };
    } else {
      return { type: 'paragraph', content: line };
    }
  });

  return formattedContent;
}

export function getMessageContent(content: unknown): {
  isText: boolean;
  formattedContent?: FormattedItem[];
  rawContent?: string;
} {
  if (typeof content === 'string') {
    return {
      isText: true,
      formattedContent: formatContent(content),
      rawContent: content
    };
  }
  return { isText: false };
}

export const generateChat = async (messages: ChatCompletionMessageParam[]) => {
  if (!OPENAI_API_KEY) {
    console.error('OpenAI API key is missing');
    return 'Error: API key is missing. Please check your environment configuration.';
  }

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: messages,
      store: true
    });

    return completion.choices[0].message.content;
  } catch (error: any) {
    console.error('OpenAI API Error:', error);
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
    } else if (error.message) {
      console.error('Error message:', error.message);
    }

    return "I'm having trouble processing your request right now. Please try again in a moment.";
  }
};
