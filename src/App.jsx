"use client";

import React, { useState, useEffect } from "react";
import {
  Phone,
  ArrowRight,
  Loader2,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";

export default function RegisterPage({ onNext }) {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [countryCode, setCountryCode] = useState("+964"); // Iraq default
  const [isLoading, setIsLoading] = useState(false);
  const [countries, setCountries] = useState([]);
  const [isLoadingCountries, setIsLoadingCountries] = useState(true);
  const [authMethod, setAuthMethod] = useState("phone");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [fullName, setFullName] = useState("");

  // Simple flag function
  const getFlag = (code) =>
    String.fromCodePoint(
      ...[...code.toUpperCase()].map((c) => 127397 + c.charCodeAt())
    );

  // Fetch country codes
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setIsLoadingCountries(true);
        const res = await fetch("https://country.io/phone.json");
        const data = await res.json();
        const nameRes = await fetch("https://country.io/names.json");
        const names = await nameRes.json();

        const result = Object.entries(data)
          .map(([key, value]) => ({
            code: `+${value}`,
            name: names[key],
            flag: getFlag(key),
          }))
          .filter((c) => c.code && c.code !== "+0")
          .sort((a, b) => {
            if (a.name === "Iraq") return -1;
            if (b.name === "Iraq") return 1;
            if (a.name === "Pakistan") return -1;
            if (b.name === "Pakistan") return 1;
            return a.name.localeCompare(b.name);
          });

        setCountries(result);
      } catch {
        setCountries([
          { code: "+964", name: "Iraq", flag: "🇮🇶" },
          { code: "+92", name: "Pakistan", flag: "🇵🇰" },
          { code: "+91", name: "India", flag: "🇮🇳" },
        ]);
      } finally {
        setIsLoadingCountries(false);
      }
    };
    fetchCountries();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (authMethod === "phone") {
      if (!phoneNumber.trim() || !fullName.trim())
        return alert("Enter name and phone");
    } else {
      if (!email || !password || !confirmPassword || !fullName)
        return alert("Please fill all fields");
      if (password !== confirmPassword) return alert("Passwords don’t match");
      if (password.length < 6)
        return alert("Password must be 6+ characters long");
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onNext?.();
    }, 1000);
  };

  const selectedCountry = countries.find((c) => c.code === countryCode);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl items-center justify-center mb-4">
            <span className="text-white text-2xl">BM</span>
          </div>
          <h1 className="text-gray-900 dark:text-white mb-2">
            BidMaster Admin Panel
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Create your admin account
          </p>
        </div>

        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle>Create Account</CardTitle>
            <CardDescription>Sign up for your admin account</CardDescription>
          </CardHeader>

          <CardContent>
            {/* Auth Switch */}
            <div className="flex bg-gray-100 dark:bg-gray-800 rounded-lg p-1 mb-6">
              {["phone", "email"].map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setAuthMethod(method)}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                    authMethod === method
                      ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm"
                      : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  {method === "phone" ? (
                    <>
                      <Phone className="h-4 w-4 inline mr-2" />
                      Phone & OTP
                    </>
                  ) : (
                    <>
                      <Mail className="h-4 w-4 inline mr-2" />
                      Email & Password
                    </>
                  )}
                </button>
              ))}
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="name"
                    placeholder="John Doe"
                    className="pl-10"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
              </div>

              {authMethod === "phone" ? (
                <>
                  {/* Phone */}
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <div className="flex gap-2">
                      <Select
                        value={countryCode}
                        onValueChange={setCountryCode}
                        disabled={isLoadingCountries}
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue>
                            {isLoadingCountries ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <div className="flex items-center gap-2">
                                <span>{selectedCountry?.flag}</span>
                                <span>{countryCode}</span>
                              </div>
                            )}
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent className="max-h-60">
                          {countries.map((c) => (
                            <SelectItem key={c.code} value={c.code}>
                              <div className="flex items-center gap-2">
                                <span>{c.flag}</span>
                                <span className="text-sm">{c.name}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      <div className="flex-1 relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="123456789"
                          className="pl-10"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                        />
                      </div>
                    </div>
                    <p className="text-xs text-gray-500">
                      Full number: {countryCode} {phoneNumber}
                    </p>
                  </div>
                </>
              ) : (
                <>
                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        className="pl-10"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div className="space-y-2">
                    <Label htmlFor="password">Password *</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        className="pl-10 pr-10"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff /> : <Eye />}
                      </button>
                    </div>
                  </div>

                  {/* Confirm Password */}
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm Password *</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="••••••••"
                        className="pl-10 pr-10"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showConfirmPassword ? <EyeOff /> : <Eye />}
                      </button>
                    </div>
                  </div>
                </>
              )}

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <ArrowRight className="mr-2 h-4 w-4" />
                )}
                Continue
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
