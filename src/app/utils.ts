import { ChatCompletionRequestMessage, Configuration, OpenAIApi } from 'openai';

const OPENAI_API_KEY = process.env.NEXT_PUBLIC_OPENAI_API_KEY;

const configuration = new Configuration({
  apiKey: OPENAI_API_KEY
});
const openai = new OpenAIApi(configuration);

interface FormattedItem {
  type: 'paragraph' | 'numberedList' | 'bulletedList';
  content: string;
}

export function formatContent(content: string): FormattedItem[] {
  const lines = content.split('\n');

  const formattedContent: FormattedItem[] = lines.map(line => {
    if (/^\d+\.\s/.test(line)) {
      // The line starts with a number, dot, and space, so it's a numbered list item
      return { type: 'numberedList', content: line };
    } else if (/^•\s/.test(line)) {
      // The line starts with a bullet and a space, so it's a bullet list item
      return { type: 'bulletedList', content: line };
    } else {
      // It's a paragraph
      return { type: 'paragraph', content: line };
    }
  });

  return formattedContent;
}

export const generateChat = async (
  messages: ChatCompletionRequestMessage[]
) => {
  try {
    const completion = await openai.createChatCompletion({
      model: 'gpt-3.5-turbo',
      messages: messages
    });

    return completion.data.choices[0].message?.content;
  } catch (err) {
    console.error(err);
  }
};
