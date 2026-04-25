import { AITool } from './types';

export const AI_TOOLS: AITool[] = [
  {
    id: 'text-generator',
    name: 'Text Generator',
    description: 'Generate high-quality blog posts, articles, or any text content.',
    iconName: 'FileText',
    promptTemplate: 'Write a comprehensive and engaging article about: {prompt}',
    creditCost: 1,
    category: 'text',
  },
  {
    id: 'summarizer',
    name: 'Summarizer',
    description: 'Summarize long texts into concise bullet points or short paragraphs.',
    iconName: 'Minimize2',
    promptTemplate: 'Summarize the following text into key takeaways:\n\n{prompt}',
    creditCost: 1,
    category: 'text',
  },
  {
    id: 'code-assistant',
    name: 'Code Assistant',
    description: 'Write, debug, or explain code in any programming language.',
    iconName: 'Code',
    promptTemplate: 'Help me with the following coding task or question:\n\n{prompt}',
    creditCost: 2,
    category: 'code',
  },
  {
    id: 'email-generator',
    name: 'Email Generator',
    description: 'Draft professional emails for sales, support, or internal comms.',
    iconName: 'Mail',
    promptTemplate: 'Draft a professional email for the following purpose: {prompt}',
    creditCost: 1,
    category: 'marketing',
  },
];

export const APP_CONFIG = {
  FREE_PLAN_CREDITS: 10,
  PRO_PLAN_CREDITS: 1000,
  PRO_PLAN_PRICE: 29, // $29/mo
};
