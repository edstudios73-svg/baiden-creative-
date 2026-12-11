import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default {
  ...defineCloudflareConfig(),
  // `npm run build` runs the OpenNext build, so OpenNext must call Next.js directly to avoid a loop.
  buildCommand: "npx next build",
};
