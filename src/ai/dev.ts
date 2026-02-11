import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-customer-feedback.ts';
import '@/ai/flows/personalize-demo-request-responses.ts';
import '@/ai/flows/generate-initial-draft-from-prompt.ts';