"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";

export function HeroSection() {
  const [amount, setAmount] = useState("500.00");
  const [selectedToken, setSelectedToken] = useState("ALGO");
  const [selectedCountry, setSelectedCountry] = useState("Netherlands");
  const [paymentMethod, setPaymentMethod] = useState("Visa");
  const [receivingAddress, setReceivingAddress] = useState("");

  const tokens = [
    { name: "ALGO", icon: "🟢" },
    { name: "USDCa", icon: "💵" },
    { name: "USDTa", icon: "💵" }
  ];

  const countries = [
    "Netherlands", "United States", "United Kingdom", "Germany", "France", "Canada"
  ];

  const paymentMethods = [
    "Visa", "Mastercard", "Bank Transfer", "Apple Pay", "Google Pay"
  ];

  return (
    <section className="py-16 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-black mb-6 max-w-4xl mx-auto">
            Your one stop shop for fiat-to-crypto on Algorand
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Lait lets users top-up in just a few clicks, offering the best rates for ALGO and stablecoins.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="rounded-xl shadow-lg bg-white border-0">
            <CardContent className="p-8">
              <div className="space-y-6">
                {/* Amount Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    You'll spend
                  </label>
                  <div className="flex space-x-2">
                    <Input
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="flex-1"
                      placeholder="500.00"
                    />
                    <Select defaultValue="USD">
                      <SelectTrigger className="w-20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD</SelectItem>
                        <SelectItem value="EUR">EUR</SelectItem>
                        <SelectItem value="GBP">GBP</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Token Selector */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    You'll buy
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {tokens.map((token) => (
                      <Button
                        key={token.name}
                        variant={selectedToken === token.name ? "default" : "outline"}
                        onClick={() => setSelectedToken(token.name)}
                        className="flex items-center space-x-2"
                      >
                        <span>{token.icon}</span>
                        <span>{token.name}</span>
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Country Selector */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Paying from
                  </label>
                  <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {countries.map((country) => (
                        <SelectItem key={country} value={country}>
                          {country}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Payment Method */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Payment method
                  </label>
                  <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {paymentMethods.map((method) => (
                        <SelectItem key={method} value={method}>
                          {method}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Receiving Address */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Receiving address
                  </label>
                  <Input
                    value={receivingAddress}
                    onChange={(e) => setReceivingAddress(e.target.value)}
                    placeholder="Enter your address"
                  />
                </div>

                {/* Offer Display */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-600">Provider</span>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      Best Rate
                    </Badge>
                  </div>
                  <div className="text-lg font-semibold text-black">Wyre</div>
                  <div className="text-sm text-gray-600">1.785 ALGO ≈ 0.28 USD</div>
                </div>

                {/* Action Button */}
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-3 text-lg">
                  Proceed with Wyre
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
