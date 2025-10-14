import React, { useState } from "react";
import { usePrivy, useLogin } from "@privy-io/react-auth";
import { useSignMessage } from "@privy-io/react-auth";
import { useWallets } from "@privy-io/react-auth";

const Connect = () => {
  const { ready, authenticated, user, logout } = usePrivy();
  const { wallets } = useWallets();
  const { login } = useLogin({
    onComplete: (user, isNewUser) => {
      console.log("User logged in successfully:", user);
      console.log("Is new user:", isNewUser);
    },
    onError: (error) => {
      console.error("Login failed:", error);
    }
  });
  
  const [signedData, setSignedData] = useState(null);
  
  const { signMessage } = useSignMessage({
    onSuccess: ({ signature }) => {
      console.log("Message signed successfully:", signature);
      setSignedData({
        message: "Hello from Privy! This is a test message.",
        signature: signature,
        timestamp: new Date().toLocaleString()
      });
    },
    onError: (error) => {
      console.error("Error signing message:", error);
    }
  });

  if (!ready) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  const handleSignMessage = async () => {
    // Get the first wallet or use the embedded wallet
    const wallet = wallets[0];
    if (!wallet) {
      console.error("No wallet found");
      return;
    }

    await signMessage(
      { message: "Hello from Privy! This is a test message." },
      { address: wallet.address }
    );
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Privy is ready!</h2>
      
      {/* Buttons */}
      <div className="flex gap-4 mb-6">
        <button 
          onClick={login}
          disabled={authenticated}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            authenticated 
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
              : 'bg-blue-600 text-white hover:bg-blue-700 cursor-pointer'
          }`}
        >
          {authenticated ? 'Connected' : 'Connect Wallet'}
        </button>

        {authenticated && (
          <button 
            onClick={logout}
            className="px-6 py-3 rounded-lg font-semibold bg-red-600 text-white hover:bg-red-700 transition-all cursor-pointer"
          >
            Disconnect
          </button>
        )}

        <button 
          onClick={handleSignMessage}
          disabled={!authenticated || wallets.length === 0}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            authenticated && wallets.length > 0
              ? 'bg-green-600 text-white hover:bg-green-700 cursor-pointer' 
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Sign Message
        </button>
      </div>

      {!authenticated && (
        <p className="text-sm text-gray-600 mb-4">
          Connect your wallet first to sign messages
        </p>
      )}

      {/* Connected Wallet Details */}
      {authenticated && wallets.length > 0 && (
        <div className="mt-6 p-6 border border-gray-300 rounded-lg bg-gray-50">
          <h3 className="text-xl font-bold mb-4">Connected Wallet Details</h3>
          
          {wallets.map((wallet, index) => (
            <div key={index} className="mb-6 p-4 bg-white rounded-md shadow-sm">
              <p className="font-semibold mb-2">Wallet #{index + 1}</p>
              <p className="mb-1">
                <strong>Address:</strong> 
                <code className="ml-2 px-2 py-1 bg-gray-100 rounded text-sm">{wallet.address}</code>
              </p>
              <p className="mb-1">
                <strong>Wallet Type:</strong> {wallet.walletClientType}
              </p>
              <p className="mb-1">
                <strong>Chain Type:</strong> {wallet.chainType}
              </p>
              {wallet.connectorType && (
                <p>
                  <strong>Connector:</strong> {wallet.connectorType}
                </p>
              )}
            </div>
          ))}

          <div className="mt-4 p-4 bg-green-50 rounded-md">
            <p className="mb-1"><strong>User ID:</strong> {user?.id}</p>
            <p><strong>Total Wallets:</strong> {wallets.length}</p>
          </div>
        </div>
      )}

      {/* Signed Message Details */}
      {signedData && (
        <div className="mt-6 p-6 border border-green-500 rounded-lg bg-green-50">
          <h3 className="text-xl font-bold mb-4">Signed Message Details</h3>
          
          <div className="mb-4">
            <p className="font-semibold mb-2">Message:</p>
            <p className="p-3 bg-white rounded-md font-mono text-sm">
              {signedData.message}
            </p>
          </div>
          
          <div className="mb-4">
            <p className="font-semibold mb-2">Signature:</p>
            <p className="p-3 bg-white rounded-md font-mono text-xs break-all">
              {signedData.signature}
            </p>
          </div>
          
          <p className="text-sm text-gray-700">
            <strong>Signed at:</strong> {signedData.timestamp}
          </p>
        </div>
      )}
    </div>
  );
};

export default Connect;
