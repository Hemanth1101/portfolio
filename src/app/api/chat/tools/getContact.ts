import { tool } from 'ai';

export const getContact = tool({
  description: 'This tool show my contact informations.',
  parameters: {},
  execute: async () => {
    return "Here is my contact informations above, Feel free to contact me I will be happy to answer you 😉";
  },
});
