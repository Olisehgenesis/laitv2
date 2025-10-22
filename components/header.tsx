"use client";

import { Button } from "@/components/ui/button";
import { ConnectButton } from "@/components/connect-button";

export function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 bg-transparent">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">L</span>
            </div>
            <span className="text-2xl font-bold text-black">lait</span>
          </div>

          {/* Navigation Menu */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-600 hover:text-black transition-colors">
              Pera Wallet
            </a>
            <a href="#" className="text-gray-600 hover:text-black transition-colors">
              Pera Learn
            </a>
            <a href="#" className="text-gray-600 hover:text-black transition-colors">
              Get Support
            </a>
          </nav>

          {/* CTA Button */}
          <div className="flex items-center space-x-4">
            <ConnectButton />
            <Button className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
              Add to your dApp
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
