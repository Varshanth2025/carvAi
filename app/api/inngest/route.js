import { generateIndustryInsights } from "../../../lib/inngest/functions";
import { inngest } from "../../../lib/inngest/client";
import { serve } from "inngest/next";

// Expose Inngest background function handlers over Next.js API routes
export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [generateIndustryInsights],
});
