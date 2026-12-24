"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { DecorativeQr } from "./decorative-qr";
import "./roblox-login.css";

const ROBLOX = "https://www.roblox.com";

const NAV_LINKS = [
  { href: `${ROBLOX}/charts`, label: "Charts" },
  { href: `${ROBLOX}/catalog`, label: "Marketplace" },
  { href: "https://create.roblox.com/", label: "Create" },
  { href: `${ROBLOX}/upgrades/robux?ctx=navpopover`, label: "Robux" },
];

const SEARCH_CHIPS = [
  "Tycoon",
  "Escape",
  "Survival",
  "Story",
  "Sandbox",
  "Escape Room",
  "Tower Defense",
  "Life",
  "RPG",
  "Quiz",
];

const FOOTER_LINKS = [
  { href: `${ROBLOX}/info/about-us?locale=en_us`, label: "About Us" },
  { href: `${ROBLOX}/info/jobs?locale=en_us`, label: "Jobs" },
  { href: `${ROBLOX}/info/blog?locale=en_us`, label: "Newsroom" },
  { href: `${ROBLOX}/info/parents?locale=en_us`, label: "Parents" },
  { href: `${ROBLOX}/giftcards?locale=en_us`, label: "Buy Gift Cards" },
  { href: `${ROBLOX}/info/help?locale=en_us`, label: "Help" },
  { href: `${ROBLOX}/info/terms?locale=en_us`, label: "Terms" },
  { href: `${ROBLOX}/info/accessibility?locale=en_us`, label: "Accessibility" },
  { href: `${ROBLOX}/info/privacy?locale=en_us`, label: "Privacy" },
];

const LANGUAGES = [
  "English (United States)",
  "Bahasa Indonesia",
  "Dansk",
  "Deutsch",
  "Español",
  "Français",
  "Italiano",
  "Nederlands",
  "Polski",
  "Português (Brasil)",
  "Tiếng Việt",
  "Türkçe",
  "日本語",
  "한국어",
  "简体中文",
];

type ModalKind = "otp" | "quick" | "sso" | null;

export function RobloxLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [modal, setModal] = useState<ModalKind>(null);
  const [otpEmail, setOtpEmail] = useState("");
  const [otpStatus, setOtpStatus] = useState("");
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [languageOpen, setLanguageOpen] = useState(false);

  const forgotHref = useMemo(() => {
    const base = `${ROBLOX}/login/forgot-password-or-username`;
    return username ? `${base}?identifier=${encodeURIComponent(username)}` : base;
  }, [username]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setModal(null);
        setSearchOpen(false);
        setMobileSearchOpen(false);
        setLanguageOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!username.trim() || !password) {
      setLoginError("Username and password required");
      return;
    }
    setPassword("");
    setLoginError("Incorrect username or password.");
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const keyword = searchQuery.trim();
    const url = keyword
      ? `${ROBLOX}/discover/?keyword=${encodeURIComponent(keyword)}`
      : `${ROBLOX}/discover`;
    window.location.href = url;
  }

  function handleOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!otpEmail.trim()) return;
    setOtpStatus("This local clone does not send email. Use roblox.com to receive a real code.");
  }

  return (
    <div className="rbx-login-page">
      <a className="rbx-skip" href="#content">
        Skip to Main Content
      </a>
      <header className="rbx-header" id="header">
        <div className="rbx-header-inner">
          <a className="rbx-logo" href={`${ROBLOX}/`} aria-label="Roblox">
            <img
              className="rbx-logo-wordmark"
              src="/sites/roblox/images/logo.svg"
              alt=""
              width={118}
              height={30}
            />
            <img
              className="rbx-logo-mark"
              src="/sites/roblox/images/logo-r.svg"
              alt=""
              width={30}
              height={30}
            />
          </a>
          <nav className="rbx-nav" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="rbx-header-right">
            <div className={`rbx-search${mobileSearchOpen ? " is-open" : ""}`}>
              <form onSubmit={handleSearch}>
                <label className="rbx-search-field">
                  <img src="/sites/roblox/images/search.svg" alt="" width={16} height={16} />
                  <input
                    type="search"
                    placeholder="Search"
                    maxLength={120}
                    autoComplete="off"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    onFocus={() => setSearchOpen(true)}
                  />
                </label>
              </form>
            </div>
            <a className="rbx-signup" href={`${ROBLOX}/account/signupredir?returnUrl=`}>
              Sign Up
            </a>
            <button
              type="button"
              className="rbx-search-icon-btn"
              aria-label="Search"
              onClick={() => {
                setMobileSearchOpen((open) => !open);
                setSearchOpen(true);
              }}
            >
              <img src="/sites/roblox/images/search.svg" alt="" width={20} height={20} />
            </button>
          </div>
          <nav className="rbx-mobile-nav" aria-label="Primary mobile">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {searchOpen ? (
        <>
          <button
            type="button"
            className="rbx-search-overlay"
            aria-label="Close search"
            onClick={() => {
              setSearchOpen(false);
              setMobileSearchOpen(false);
            }}
          />
          <div className="rbx-search-landing">
            <p>Try searching for</p>
            <div className="rbx-search-chips">
              {SEARCH_CHIPS.map((chip) => (
                <a
                  key={chip}
                  href={`${ROBLOX}/discover/?Keyword=${encodeURIComponent(chip)}`}
                >
                  {chip}
                </a>
              ))}
            </div>
          </div>
        </>
      ) : null}

      <main className="rbx-main" id="content">
        <div className="rbx-hero">
          <div className="rbx-login-stage">
            <section className="rbx-login-card" aria-labelledby="login-heading">
              <h1 id="login-heading">Login to Roblox</h1>
              <form onSubmit={handleLogin} noValidate>
                <div className="rbx-field">
                  <label className="rbx-skip" htmlFor="login-username">
                    Username/Email/Phone
                  </label>
                  <input
                    id="login-username"
                    name="username"
                    type="text"
                    autoComplete="username"
                    placeholder="Username/Email/Phone"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                  />
                </div>
                <div className="rbx-field">
                  <label className="rbx-skip" htmlFor="login-password">
                    Password
                  </label>
                  <input
                    id="login-password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="Password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                  />
                  {loginError ? (
                    <p className="rbx-login-error" id="login-form-error">
                      {loginError}
                    </p>
                  ) : null}
                </div>
                <button type="submit" className="rbx-btn-login" id="login-button">
                  Log In
                </button>
              </form>
              <div className="rbx-forgot">
                <a href={forgotHref}>Forgot Password or Username?</a>
              </div>
              <div className="rbx-divider" />
              <button
                type="button"
                className="rbx-btn-control rbx-btn-otp"
                onClick={() => {
                  setOtpStatus("");
                  setModal("otp");
                }}
              >
                Email Me a One-Time Code
              </button>
              <button
                type="button"
                className="rbx-btn-control rbx-btn-quick"
                onClick={() => setModal("quick")}
              >
                Quick Sign-in
              </button>
              <button
                type="button"
                className="rbx-btn-control rbx-btn-other"
                onClick={() => setModal("sso")}
              >
                Other sign-in options
              </button>
              <div className="rbx-signup-option">
                <span>Don&apos;t have an account?</span>
                <a href={`${ROBLOX}/CreateAccount`}>Sign Up</a>
              </div>
            </section>
          </div>
        </div>
      </main>

      <footer className="rbx-footer">
        <div className="rbx-footer-inner">
          <ul className="rbx-footer-links">
            {FOOTER_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => {
                  window.open(`${ROBLOX}/my/account#!/privacy?locale=en_us`, "_blank");
                }}
              >
                Your Privacy Choices
                <img src="/sites/roblox/images/privacy-choices.webp" alt="" width={30} height={14} />
              </button>
            </li>
            <li>
              <a href={`${ROBLOX}/sitemap?locale=en_us`} target="_blank" rel="noreferrer">
                Sitemap
              </a>
            </li>
            <li className="rbx-footer-spacer" aria-hidden="true" />
          </ul>
          <div className="rbx-footer-bottom">
            <div className="rbx-lang">
              <button
                type="button"
                className="rbx-lang-btn"
                aria-expanded={languageOpen}
                onClick={() => setLanguageOpen((open) => !open)}
              >
                <span>{language}</span>
                <img src="/sites/roblox/images/chevron-down.svg" alt="" width={16} height={16} />
              </button>
              {languageOpen ? (
                <ul className="rbx-lang-menu" role="listbox">
                  {LANGUAGES.map((item) => (
                    <li key={item}>
                      <button
                        type="button"
                        aria-selected={item === language}
                        onClick={() => {
                          setLanguage(item);
                          setLanguageOpen(false);
                        }}
                      >
                        {item}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
            <p className="rbx-copyright">
              ©2026 Roblox Corporation. Roblox, the Roblox logo and Powering Imagination are among
              our registered and unregistered trademarks in the U.S. and other countries.
            </p>
          </div>
        </div>
      </footer>

      {modal === "sso" ? (
        <div className="rbx-modal-backdrop" onClick={() => setModal(null)}>
          <div
            className="rbx-modal"
            role="dialog"
            aria-labelledby="sso-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="rbx-modal-header">
              <button
                type="button"
                className="rbx-modal-close"
                aria-label="close"
                onClick={() => setModal(null)}
              >
                <img src="/sites/roblox/images/close.svg" alt="" width={16} height={16} />
              </button>
              <h4 id="sso-title">Other sign-in options</h4>
            </div>
            <div className="rbx-modal-body">
              <button
                type="button"
                className="rbx-sso-btn"
                onClick={() => {
                  window.location.href = `${ROBLOX}/Login`;
                }}
              >
                <img src="/sites/roblox/images/google.svg" alt="" width={16} height={16} />
                Google
              </button>
              <button
                type="button"
                className="rbx-sso-btn"
                onClick={() => {
                  window.location.href = `${ROBLOX}/Login`;
                }}
              >
                <img src="/sites/roblox/images/apple.svg" alt="" width={16} height={16} />
                Apple
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {modal === "otp" ? (
        <div className="rbx-modal-backdrop" onClick={() => setModal(null)}>
          <div
            className="rbx-modal rbx-otp-modal"
            role="dialog"
            aria-labelledby="otp-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="rbx-modal-header">
              <button
                type="button"
                className="rbx-modal-close left"
                aria-label="Close"
                onClick={() => setModal(null)}
              >
                <img src="/sites/roblox/images/close.svg" alt="" width={16} height={16} />
              </button>
              <h2 id="otp-title">Get One-Time Code</h2>
            </div>
            <form className="rbx-otp-body" onSubmit={handleOtp}>
              <p>Enter the email verified on your account to receive a one-time code.</p>
              <label className="rbx-otp-input">
                <span className="rbx-skip">Email</span>
                <input
                  type="email"
                  placeholder="Email"
                  autoComplete="email"
                  maxLength={320}
                  value={otpEmail}
                  onChange={(event) => setOtpEmail(event.target.value)}
                />
              </label>
              <button type="submit" className="rbx-otp-send" disabled={!otpEmail.trim()}>
                Send Code
              </button>
              {otpStatus ? <p className="rbx-otp-status">{otpStatus}</p> : null}
            </form>
          </div>
        </div>
      ) : null}

      {modal === "quick" ? (
        <div className="rbx-modal-backdrop" onClick={() => setModal(null)}>
          <div
            className="rbx-modal"
            role="dialog"
            aria-labelledby="quick-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="rbx-modal-header">
              <button
                type="button"
                className="rbx-modal-close left"
                aria-label="close"
                onClick={() => setModal(null)}
              >
                <img src="/sites/roblox/images/close.svg" alt="" width={16} height={16} />
              </button>
              <h4 id="quick-title">Quick Sign In Code</h4>
            </div>
            <div className="rbx-quick-body">
              <b>Option 1</b>
              <DecorativeQr />
              <p className="rbx-quick-help">
                Scan this QR code from your logged in device&apos;s camera.
                <br />
                <a
                  href="https://en.help.roblox.com/hc/en-us/articles/360056582012"
                  target="_blank"
                  rel="noreferrer"
                >
                  Having trouble?
                </a>
              </p>
              <p className="rbx-quick-copy" style={{ marginTop: 16 }}>
                <b>Option 2</b>
              </p>
              <div className="rbx-quick-code">LOCAL1</div>
              <p className="rbx-quick-help">
                Open your Roblox app and go to:
                <br />
                <b>More Page &gt; Quick Sign In</b> to enter your code.
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
