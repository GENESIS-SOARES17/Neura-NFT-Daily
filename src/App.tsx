import React from 'react';
import { Toaster } from 'react-hot-toast';
import { Background } from './components/Background';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { NFTCreator } from './components/NFTCreator';
import { MyNFTs } from './components/MyNFTs';

function App() {
  return (
    <div className="min-h-screen text-text">
      <Background />
      <Header />
      
      <main className="pt-24 sm:pt-28 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Hero />
          
          {/* Main Content */}
          <section className="mb-12 lg:mb-16">
            <NFTCreator />
          </section>

          {/* My NFTs Section */}
          <section>
            <MyNFTs />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="glass border-t border-border/50 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-text-secondary">
              © 2025 Neura NFT. Built for Neura Testnet.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://testnet.explorer.neuraprotocol.io"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-text-secondary hover:text-primary transition-colors"
              >
                Block Explorer
              </a>
              <a
                href="https://rpc.ankr.com/neura_testnet"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-text-secondary hover:text-primary transition-colors"
              >
                RPC Endpoint
              </a>
            </div>
          </div>
        </div>
      </footer>

      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1E293B',
            color: '#FFFFFF',
            border: '1px solid #475569',
            borderRadius: '12px',
            padding: '16px',
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#FFFFFF',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#FFFFFF',
            },
          },
        }}
      />
    </div>
  );
}

export default App;
