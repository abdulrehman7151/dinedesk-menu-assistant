"use client";

import { useMemo, type ReactNode } from "react";
import { AiConnect } from "@tensorpass/aiconnect";
import { AiConnectProvider } from "@tensorpass/aiconnect-react";
import "@tensorpass/aiconnect-react/styles.css";

export function Providers({ children }: { children: ReactNode }) {
  const client = useMemo(
    () =>
      new AiConnect({
        // Public site key (tpk_...). Create one with:
        //   npx @tensorpass/aiconnect site-key <your-domain>
        // Without it the chat still works for AI Wallet visitors;
        // the key adds free answers + TensorPass sign-in for everyone else.
        siteKey: process.env.NEXT_PUBLIC_TENSORPASS_SITE_KEY,
      }),
    [],
  );

  return (
    <AiConnectProvider client={client} locale="en">
      {children}
    </AiConnectProvider>
  );
}
