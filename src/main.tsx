import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { PrivyProvider } from "@privy-io/react-auth";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <PrivyProvider
      appId="cmgqru94k00lwjs0dhvwlz34h"
      clientId="client-WY6RcmoPsjdYTSXCwCXsvfdiG1NKiZRGV7PD7Lp4ZSo8U"
      config={{
        // Create embedded wallets for users who don't have a wallet
        embeddedWallets: {
          ethereum: {
            createOnLogin: "users-without-wallets",
          },
        },
        loginMethods: ["wallet"],
      }}
    >
      <App />
    </PrivyProvider>
  </StrictMode>
);
