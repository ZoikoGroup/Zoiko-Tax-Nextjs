"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

type AuthTab = "login" | "register" | "reset";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SSO_PROVIDERS = [
  {
    id: "microsoft",
    label: "Continue with Microsoft",
    icon: "/login/icon-microsoft.svg",
    iconWidth: 28,
    iconHeight: 28,
    paddingLeft: "pl-[23px]",
    gapClass: "gap-[20px] sm:gap-[37px]",
    textClass: "text-[16.6px] leading-[22.1px] tracking-[-0.506px]",
  },
  {
    id: "google",
    label: "Continue with Google",
    icon: "/login/icon-google.svg",
    iconWidth: 31,
    iconHeight: 31,
    paddingLeft: "pl-[22px]",
    gapClass: "gap-[18px] sm:gap-[35px]",
    textClass: "text-[15.5px] leading-[20.27px]",
  },
  {
    id: "apple",
    label: "Continue with Apple",
    icon: "/login/icon-apple.svg",
    iconWidth: 31,
    iconHeight: 31,
    paddingLeft: "pl-[22px]",
    gapClass: "gap-[18px] sm:gap-[35px]",
    textClass: "text-[15.2px] leading-[20.23px]",
  },
  {
    id: "sso",
    label: "Continue with Company SSO",
    icon: "/login/icon-company-sso.svg",
    iconWidth: 28,
    iconHeight: 28,
    paddingLeft: "pl-[23px]",
    gapClass: "gap-[20px] sm:gap-[37px]",
    textClass: "text-[16.6px] leading-[22.1px] tracking-[-0.371px]",
  },
] as const;

const FOOTER_LINKS = [
  { label: "Privacy", href: "/privacy-data-protection", textClass: "text-[13.5px] tracking-[-0.023px]" },
  { label: "Terms", href: "/trust-center", textClass: "text-[13.7px] tracking-[-0.161px]" },
  { label: "Accessibility", href: "/accessibility", textClass: "text-[13.3px] tracking-[-0.118px]" },
  { label: "Help", href: "/customer-support", textClass: "text-[14px] tracking-[-0.229px]" },
] as const;

export default function LoginCardSection() {
  const [activeTab, setActiveTab] = useState<AuthTab>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: "error" | "success"; text: string } | null>(null);

  const switchTab = (tab: AuthTab) => {
    setActiveTab(tab);
    setStatusMessage(null);
  };

  const handleLoginSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!EMAIL_PATTERN.test(email.trim())) {
      setStatusMessage({ type: "error", text: "Enter a valid work email address, like name@company.com." });
      return;
    }
    if (!password.trim()) {
      setStatusMessage({ type: "error", text: "Enter your password to continue." });
      return;
    }
    setStatusMessage({
      type: "success",
      text: "Credentials validated. Enterprise identity sign-in is ready to connect.",
    });
  };

  const handleRegisterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!fullName.trim() || !companyName.trim()) {
      setStatusMessage({ type: "error", text: "Enter your full name and company name." });
      return;
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      setStatusMessage({ type: "error", text: "Enter a valid work email address, like name@company.com." });
      return;
    }
    if (password.length < 8) {
      setStatusMessage({ type: "error", text: "Use at least 8 characters for your password." });
      return;
    }
    setStatusMessage({
      type: "success",
      text: "Workspace registration request captured for your ZoikoTax organization.",
    });
  };

  const handleResetSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!EMAIL_PATTERN.test(email.trim())) {
      setStatusMessage({ type: "error", text: "Enter a valid work email address to receive reset instructions." });
      return;
    }
    setStatusMessage({
      type: "success",
      text: `If an account exists for ${email.trim()}, reset instructions have been prepared.`,
    });
  };

  const handleProviderClick = (providerLabel: string) => {
    setStatusMessage({
      type: "success",
      text: `${providerLabel} handoff is ready to connect to your identity provider.`,
    });
  };

  const headingCopy =
    activeTab === "login"
      ? { title: "Welcome back!", subtitle: "Sign in to your ZoikoTax account." }
      : activeTab === "register"
        ? { title: "Create account", subtitle: "Set up your ZoikoTax workspace." }
        : { title: "Reset password", subtitle: "Recover access to your ZoikoTax account." };

  return (
    <section
      aria-label="Account authentication"
      className="relative z-10 flex w-full justify-center px-4 pb-8 pt-2 sm:px-6 lg:w-auto lg:shrink-0 lg:p-[11px] lg:pl-0"
    >
      <div className="flex w-full max-w-[589px] flex-col justify-between gap-8 rounded-[22px] bg-[#fcfafa] px-5 pb-[25px] pt-[27px] shadow-[0px_10px_20px_rgba(20,10,40,0.25)] sm:px-[28px] lg:w-[589px] lg:min-h-[938px] lg:pl-[28px] lg:pr-[31px]">
        <div className="mx-auto flex w-full max-w-[498.5px] flex-col items-start gap-[16px]">
          {/* Top navigation tabs & brand header */}
          <div className="flex w-full flex-col items-center gap-[37px]">
            <div
              role="tablist"
              aria-label="Authentication mode"
              className="grid w-full grid-cols-[1fr_1fr_auto_1fr] items-center sm:grid-cols-[129px_165px_auto_1fr]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "login"}
                onClick={() => switchTab("login")}
                className={`relative pb-[11.5px] text-center text-[15px] sm:text-[17px] leading-[22.1px] tracking-[-0.128px] text-[#14123f] transition-colors cursor-pointer ${
                  activeTab === "login" ? "font-bold" : "font-medium opacity-85 hover:opacity-100"
                }`}
              >
                Login
                {activeTab === "login" && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-1/2 h-[5px] w-full max-w-[129px] -translate-x-1/2 rounded-[2.5px] bg-[#f5822a]"
                  />
                )}
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "register"}
                onClick={() => switchTab("register")}
                className={`relative pb-[11.5px] text-center text-[15px] sm:text-[17px] leading-[22.1px] tracking-[-0.161px] text-[#14123f] transition-colors cursor-pointer ${
                  activeTab === "register" ? "font-bold" : "font-medium opacity-85 hover:opacity-100"
                }`}
              >
                Register
                {activeTab === "register" && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-1/2 h-[5px] w-full max-w-[129px] -translate-x-1/2 rounded-[2.5px] bg-[#f5822a]"
                  />
                )}
              </button>

              <div
                aria-hidden="true"
                className="mb-[11.5px] h-[20px] w-[0.8px] bg-[#efeaea]"
              />

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "reset"}
                onClick={() => switchTab("reset")}
                className={`relative whitespace-nowrap pb-[11.5px] text-center text-[14.5px] sm:text-[16.7px] leading-[22.1px] tracking-[-0.193px] text-[#14123f] transition-colors cursor-pointer ${
                  activeTab === "reset" ? "font-bold" : "font-medium opacity-85 hover:opacity-100"
                }`}
              >
                Reset Password
                {activeTab === "reset" && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-1/2 h-[5px] w-full max-w-[129px] -translate-x-1/2 rounded-[2.5px] bg-[#f5822a]"
                  />
                )}
              </button>
            </div>

            <div className="flex w-full max-w-[387px] flex-col items-center gap-[7px]">
              <Image
                src="/login/zoikotax-logo-card.svg"
                alt="ZoikoTax"
                width={387}
                height={68}
                unoptimized
                priority
                className="h-auto w-full max-w-[387px]"
              />
              <div className="flex w-full max-w-[310px] flex-col items-center text-center">
                <h2 className="-mb-[5px] w-full text-[30px] font-bold leading-[42px] tracking-[-0.794px] text-[#14123f] sm:text-[36.4px] sm:leading-[48.1px]">
                  {headingCopy.title}
                </h2>
                <p className="w-full text-[16.5px] font-normal leading-[24px] tracking-[0.306px] text-[#5f6c97] sm:text-[19.2px] sm:leading-[26.65px]">
                  {headingCopy.subtitle}
                </p>
              </div>
            </div>
          </div>

          {activeTab === "login" && (
            <>
              {/* SSO Providers + Email/Password Form */}
              <div className="flex w-full flex-col items-start gap-[15px]">
                <div className="flex w-full flex-col gap-[10px]">
                  {SSO_PROVIDERS.map((provider) => (
                    <button
                      key={provider.id}
                      type="button"
                      onClick={() => handleProviderClick(provider.label)}
                      className={`group flex h-[47.5px] w-full items-center justify-between rounded-[6px] border border-[#dcdfeb] bg-white ${provider.paddingLeft} pr-[18px] text-left transition-colors hover:border-[#8f9cc4] hover:bg-[#f8f9fc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5822a] cursor-pointer`}
                    >
                      <span className={`flex items-center ${provider.gapClass}`}>
                        <Image
                          src={provider.icon}
                          alt=""
                          width={provider.iconWidth}
                          height={provider.iconHeight}
                          unoptimized
                          aria-hidden="true"
                          className="shrink-0"
                        />
                        <span className={`font-medium text-[#14123f] ${provider.textClass}`}>
                          {provider.label}
                        </span>
                      </span>
                      <Image
                        src="/login/icon-chevron-right.svg"
                        alt=""
                        width={22}
                        height={22}
                        unoptimized
                        aria-hidden="true"
                        className="shrink-0 transition-transform group-hover:translate-x-0.5"
                      />
                    </button>
                  ))}
                </div>

                {/* Divider */}
                <div className="flex w-full items-center gap-[19px]" role="separator" aria-label="or sign in with email">
                  <span className="h-px flex-1 bg-[#8f9cc4]" />
                  <span className="whitespace-nowrap text-[16.2px] font-normal leading-[22.1px] tracking-[0.149px] text-[#5f6c97]">
                    or sign in with email
                  </span>
                  <span className="h-px flex-1 bg-[#8f9cc4]" />
                </div>

                {/* Email & Password Fields */}
                <form id="zoiko-login-form" onSubmit={handleLoginSubmit} noValidate className="flex w-full flex-col gap-[13px]">
                  <div className="flex w-full flex-col gap-[6px]">
                    <label
                      htmlFor="login-email"
                      className="text-[16.1px] font-medium leading-[21.45px] tracking-[-0.361px] text-[#14123f]"
                    >
                      Work email address
                    </label>
                    <div className="flex h-[46px] w-full items-center gap-[20px] rounded-[6px] border border-[#dcdfeb] bg-white pl-[17px] pr-[17px] transition-colors focus-within:border-[#f5822a]">
                      <Image
                        src="/login/icon-email.svg"
                        alt=""
                        width={26}
                        height={26}
                        unoptimized
                        aria-hidden="true"
                        className="shrink-0"
                      />
                      <input
                        id="login-email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        inputMode="email"
                        placeholder="name@company.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (statusMessage) setStatusMessage(null);
                        }}
                        className="w-full min-w-0 bg-transparent text-[16.1px] leading-[21.45px] text-[#14123f] placeholder:tracking-[-0.486px] placeholder:text-[#8b96ba] outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex w-full flex-col gap-[6px]">
                    <label
                      htmlFor="login-password"
                      className="text-[16.5px] font-medium leading-[21.45px] tracking-[-0.24px] text-[#14123f]"
                    >
                      Password
                    </label>
                    <div className="flex h-[46.5px] w-full items-center justify-between gap-3 rounded-[6px] border border-[#dcdfeb] bg-white pl-[17px] pr-[19px] transition-colors focus-within:border-[#f5822a]">
                      <div className="flex flex-1 min-w-0 items-center gap-[22px]">
                        <Image
                          src="/login/icon-password-lock.svg"
                          alt=""
                          width={26}
                          height={26}
                          unoptimized
                          aria-hidden="true"
                          className="shrink-0"
                        />
                        <input
                          id="login-password"
                          type={showPassword ? "text" : "password"}
                          name="password"
                          autoComplete="current-password"
                          placeholder="Enter your password"
                          value={password}
                          onChange={(e) => {
                            setPassword(e.target.value);
                            if (statusMessage) setStatusMessage(null);
                          }}
                          className="w-full min-w-0 bg-transparent text-[16px] leading-[21.45px] text-[#14123f] placeholder:tracking-[-0.118px] placeholder:text-[#8b96ba] outline-none"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        aria-pressed={showPassword}
                        className="shrink-0 rounded p-0.5 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5822a] cursor-pointer"
                      >
                        <Image
                          src="/login/icon-eye.svg"
                          alt=""
                          width={27}
                          height={27}
                          unoptimized
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>

                  <div className="flex w-full flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={rememberMe}
                      onClick={() => setRememberMe((prev) => !prev)}
                      className="inline-flex items-center gap-[15px] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5822a] cursor-pointer"
                    >
                      <span
                        className={`flex size-[20px] shrink-0 items-center justify-center rounded-[4px] transition-colors ${
                          rememberMe ? "bg-[#f5822a]" : "bg-transparent"
                        }`}
                      >
                        <Image
                          src="/login/icon-checkbox.svg"
                          alt=""
                          width={20}
                          height={20}
                          unoptimized
                          aria-hidden="true"
                        />
                      </span>
                      <span className="text-[16.1px] font-medium leading-[21.45px] tracking-[-0.483px] text-[#14123f]">
                        Remember me for 30 days
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => switchTab("reset")}
                      className="text-[16.4px] font-medium leading-[21.45px] tracking-[-0.041px] text-[#e8711f] hover:underline underline-offset-4 cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  </div>

                  {statusMessage && (
                    <p
                      role={statusMessage.type === "error" ? "alert" : "status"}
                      className={`text-sm font-medium ${
                        statusMessage.type === "error" ? "text-[#b3261e]" : "text-[#26735b]"
                      }`}
                    >
                      {statusMessage.text}
                    </p>
                  )}
                </form>
              </div>

              {/* Submit CTA & Register Link */}
              <div className="flex w-full flex-col items-center gap-[20px]">
                <button
                  type="submit"
                  form="zoiko-login-form"
                  className="group relative flex h-[55px] w-full items-center justify-center gap-[15px] overflow-hidden rounded-[7px] px-6 text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c25a23] cursor-pointer"
                >
                  <Image
                    src="/login/login-button-bg.svg"
                    alt=""
                    fill
                    unoptimized
                    aria-hidden="true"
                    className="pointer-events-none object-fill"
                  />
                  <span className="relative z-10 text-[22.5px] font-medium leading-[29.25px] tracking-[0.22px] text-white">
                    Log In
                  </span>
                  <Image
                    src="/login/icon-arrow-right.svg"
                    alt=""
                    width={29}
                    height={29}
                    unoptimized
                    aria-hidden="true"
                    className="relative z-10 transition-transform group-hover:translate-x-0.5"
                  />
                </button>

                <div className="flex items-center justify-center gap-[13px] whitespace-nowrap">
                  <span className="text-[19.4px] font-normal leading-[26.65px] tracking-[-0.501px] text-[#5f6c97]">
                    New to ZoikoTax?
                  </span>
                  <button
                    type="button"
                    onClick={() => switchTab("register")}
                    className="text-[20.8px] font-bold leading-[27.3px] tracking-[0.031px] text-[#cc5c1e] hover:underline underline-offset-4 cursor-pointer"
                  >
                    Register
                  </button>
                </div>
              </div>
            </>
          )}

          {activeTab === "register" && (
            <form onSubmit={handleRegisterSubmit} noValidate className="flex w-full flex-col gap-4 pt-1">
              <div className="flex flex-col gap-[6px]">
                <label htmlFor="register-name" className="text-[16.1px] font-medium leading-[21.45px] text-[#14123f]">
                  Full name
                </label>
                <div className="flex h-[46px] w-full items-center rounded-[6px] border border-[#dcdfeb] bg-white px-[17px] focus-within:border-[#f5822a]">
                  <input
                    id="register-name"
                    type="text"
                    placeholder="Alex Morgan"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (statusMessage) setStatusMessage(null);
                    }}
                    className="w-full bg-transparent text-[16px] text-[#14123f] placeholder:text-[#8b96ba] outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-[6px]">
                <label htmlFor="register-company" className="text-[16.1px] font-medium leading-[21.45px] text-[#14123f]">
                  Company name
                </label>
                <div className="flex h-[46px] w-full items-center gap-[20px] rounded-[6px] border border-[#dcdfeb] bg-white px-[17px] focus-within:border-[#f5822a]">
                  <Image src="/login/icon-company-sso.svg" alt="" width={24} height={24} unoptimized aria-hidden="true" />
                  <input
                    id="register-company"
                    type="text"
                    placeholder="Acme Telecom Ltd"
                    value={companyName}
                    onChange={(e) => {
                      setCompanyName(e.target.value);
                      if (statusMessage) setStatusMessage(null);
                    }}
                    className="w-full bg-transparent text-[16px] text-[#14123f] placeholder:text-[#8b96ba] outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-[6px]">
                <label htmlFor="register-email" className="text-[16.1px] font-medium leading-[21.45px] text-[#14123f]">
                  Work email address
                </label>
                <div className="flex h-[46px] w-full items-center gap-[20px] rounded-[6px] border border-[#dcdfeb] bg-white px-[17px] focus-within:border-[#f5822a]">
                  <Image src="/login/icon-email.svg" alt="" width={26} height={26} unoptimized aria-hidden="true" />
                  <input
                    id="register-email"
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (statusMessage) setStatusMessage(null);
                    }}
                    className="w-full bg-transparent text-[16px] text-[#14123f] placeholder:text-[#8b96ba] outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-[6px]">
                <label htmlFor="register-password" className="text-[16.1px] font-medium leading-[21.45px] text-[#14123f]">
                  Password
                </label>
                <div className="flex h-[46.5px] w-full items-center justify-between gap-3 rounded-[6px] border border-[#dcdfeb] bg-white pl-[17px] pr-[19px] focus-within:border-[#f5822a]">
                  <div className="flex flex-1 min-w-0 items-center gap-[22px]">
                    <Image src="/login/icon-password-lock.svg" alt="" width={26} height={26} unoptimized aria-hidden="true" />
                    <input
                      id="register-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a password (8+ characters)"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (statusMessage) setStatusMessage(null);
                      }}
                      className="w-full bg-transparent text-[16px] text-[#14123f] placeholder:text-[#8b96ba] outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="shrink-0 cursor-pointer"
                  >
                    <Image src="/login/icon-eye.svg" alt="" width={27} height={27} unoptimized aria-hidden="true" />
                  </button>
                </div>
              </div>

              {statusMessage && (
                <p
                  role={statusMessage.type === "error" ? "alert" : "status"}
                  className={`text-sm font-medium ${
                    statusMessage.type === "error" ? "text-[#b3261e]" : "text-[#26735b]"
                  }`}
                >
                  {statusMessage.text}
                </p>
              )}

              <button
                type="submit"
                className="group relative mt-2 flex h-[55px] w-full items-center justify-center gap-[15px] overflow-hidden rounded-[7px] px-6 text-white cursor-pointer"
              >
                <Image
                  src="/login/login-button-bg.svg"
                  alt=""
                  fill
                  unoptimized
                  aria-hidden="true"
                  className="pointer-events-none object-fill"
                />
                <span className="relative z-10 text-[22.5px] font-medium leading-[29.25px] text-white">
                  Register
                </span>
                <Image
                  src="/login/icon-arrow-right.svg"
                  alt=""
                  width={29}
                  height={29}
                  unoptimized
                  aria-hidden="true"
                  className="relative z-10 transition-transform group-hover:translate-x-0.5"
                />
              </button>

              <div className="flex items-center justify-center gap-[13px] pt-1">
                <span className="text-[18px] text-[#5f6c97]">Already have an account?</span>
                <button
                  type="button"
                  onClick={() => switchTab("login")}
                  className="text-[19px] font-bold text-[#cc5c1e] hover:underline underline-offset-4 cursor-pointer"
                >
                  Log In
                </button>
              </div>
            </form>
          )}

          {activeTab === "reset" && (
            <form onSubmit={handleResetSubmit} noValidate className="flex w-full flex-col gap-5 pt-2">
              <div className="flex flex-col gap-[6px]">
                <label htmlFor="reset-email" className="text-[16.1px] font-medium leading-[21.45px] text-[#14123f]">
                  Work email address
                </label>
                <div className="flex h-[46px] w-full items-center gap-[20px] rounded-[6px] border border-[#dcdfeb] bg-white px-[17px] focus-within:border-[#f5822a]">
                  <Image src="/login/icon-email.svg" alt="" width={26} height={26} unoptimized aria-hidden="true" />
                  <input
                    id="reset-email"
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (statusMessage) setStatusMessage(null);
                    }}
                    className="w-full bg-transparent text-[16px] text-[#14123f] placeholder:text-[#8b96ba] outline-none"
                  />
                </div>
              </div>

              {statusMessage && (
                <p
                  role={statusMessage.type === "error" ? "alert" : "status"}
                  className={`text-sm font-medium ${
                    statusMessage.type === "error" ? "text-[#b3261e]" : "text-[#26735b]"
                  }`}
                >
                  {statusMessage.text}
                </p>
              )}

              <button
                type="submit"
                className="group relative flex h-[55px] w-full items-center justify-center gap-[15px] overflow-hidden rounded-[7px] px-6 text-white cursor-pointer"
              >
                <Image
                  src="/login/login-button-bg.svg"
                  alt=""
                  fill
                  unoptimized
                  aria-hidden="true"
                  className="pointer-events-none object-fill"
                />
                <span className="relative z-10 text-[21px] font-medium leading-[29.25px] text-white">
                  Send Reset Link
                </span>
                <Image
                  src="/login/icon-arrow-right.svg"
                  alt=""
                  width={29}
                  height={29}
                  unoptimized
                  aria-hidden="true"
                  className="relative z-10 transition-transform group-hover:translate-x-0.5"
                />
              </button>

              <div className="flex items-center justify-center gap-[13px] pt-1">
                <span className="text-[18px] text-[#5f6c97]">Remembered your password?</span>
                <button
                  type="button"
                  onClick={() => switchTab("login")}
                  className="text-[19px] font-bold text-[#cc5c1e] hover:underline underline-offset-4 cursor-pointer"
                >
                  Back to Login
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Card Footer */}
        <footer className="flex w-full flex-col items-center justify-between gap-3 sm:flex-row">
          <nav aria-label="Legal and support">
            <ul className="flex flex-wrap items-center gap-[12px] sm:gap-[15px]">
              {FOOTER_LINKS.map((item, idx) => (
                <li key={item.label} className="flex items-center gap-[12px] sm:gap-[15px]">
                  {idx > 0 && <span aria-hidden="true" className="h-[14px] w-px bg-[#5f6c97]" />}
                  <Link
                    href={item.href}
                    className={`font-normal leading-[18.2px] text-[#5f6c97] hover:text-[#14123f] hover:underline underline-offset-4 ${item.textClass}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <p className="whitespace-nowrap text-[12.6px] font-normal leading-[18.2px] tracking-[0.031px] text-[#5f6c97]">
            © 2026 Zoiko Tech Inc.
          </p>
        </footer>
      </div>
    </section>
  );
}
