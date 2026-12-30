"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Globe, Menu, Search, UserRound, X } from "lucide-react";
import Logo from "./Logo";
import MenuPanel, { PendingBadge } from "./MenuPanel";
import { megaMenus, utilityMenus, type NavMenu } from "./menu-data";

const demoButtonClass =
  "inline-flex h-12 items-center justify-center whitespace-nowrap rounded-full bg-linear-to-b from-nav-cta-from to-nav-cta-to px-6 text-base font-bold text-white transition-[filter] hover:brightness-110 2xl:px-7";

const menuId = (label: string) => `nav-menu-${label.toLowerCase()}`;

// Grace period so the pointer can travel from a trigger down into its panel.
const CLOSE_DELAY_MS = 150;

// Main dropdown widths, by number of columns.
const panelWidth = (menu: NavMenu) => (menu.sections.length > 3 ? 1140 : 900);
// Company / Support dropdowns: fixed width, pointer three quarters of the way along.
const UTILITY_PANEL_WIDTH = 268;
const UTILITY_ARROW_LEFT = 202;

type PanelPosition = { left: number; width: number; arrowLeft: number };

const panelMotion = {
  initial: { opacity: 0, y: -8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.18, ease: "easeOut" },
} as const;

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [position, setPosition] = useState<PanelPosition>({ left: 0, width: 0, arrowLeft: 0 });
  const [openMobileMenu, setOpenMobileMenu] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenMenu(null), CLOSE_DELAY_MS);
  };

  const closeAll = () => {
    cancelClose();
    setOpenMenu(null);
    setIsMenuOpen(false);
  };

  const openUtilityMenu = (label: string) => {
    cancelClose();
    setOpenMenu(label);
  };

  // Centre the panel under its trigger, kept between the start of the nav and
  // the right edge of the header content.
  const openMegaMenu = (menu: NavMenu, event: MouseEvent<HTMLButtonElement>) => {
    cancelClose();
    if (!rowRef.current || !navRef.current) return;
    const trigger = event.currentTarget.getBoundingClientRect();
    const row = rowRef.current.getBoundingClientRect();
    const nav = navRef.current.getBoundingClientRect();

    const center = trigger.left + trigger.width / 2;
    const width = Math.min(panelWidth(menu), row.width);
    const maxLeft = row.right - width;
    const minLeft = Math.min(nav.left, maxLeft);
    const left = Math.min(Math.max(center - width / 2, minLeft), maxLeft);

    setPosition({ left, width, arrowLeft: center - left });
    setOpenMenu(menu.label);
  };

  useEffect(() => {
    if (!openMenu) return;

    const close = () => setOpenMenu(null);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      document.getElementById(`${menuId(openMenu)}-trigger`)?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) close();
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", close);
    };
  }, [openMenu]);

  useEffect(() => cancelClose, []);

  const activeMegaMenu = megaMenus.find((menu) => menu.label === openMenu);

  return (
    // On desktop the utility bar (41px) scrolls away and the 81px main row stays
    // pinned; pages offset their own sticky elements and anchors by that height.
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-black/5 bg-white font-figtree xl:-top-[41px]"
    >
      {/* Utility bar */}
      <div className="relative z-10 hidden bg-nav-bar text-white xl:block">
        <div className="mx-auto flex h-[41px] w-full max-w-[1548px] items-center justify-between px-8">
          <p className="text-base">Global Telecom Tax &amp; Regulatory Platform</p>

          <div className="flex items-center gap-3.5 text-[15px]">
            {utilityMenus.map((menu) => {
              const isOpen = openMenu === menu.label;
              return (
                <div key={menu.label} className="flex items-center gap-3.5">
                  <div className="relative" onMouseLeave={scheduleClose}>
                    <button
                      id={`${menuId(menu.label)}-trigger`}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={menuId(menu.label)}
                      onMouseEnter={() => openUtilityMenu(menu.label)}
                      onClick={() => openUtilityMenu(menu.label)}
                      className={`flex h-8 items-center gap-2 rounded-md px-2 transition-colors ${
                        isOpen ? "bg-white/15" : "hover:bg-white/15"
                      }`}
                    >
                      {menu.label}
                      <ChevronDown
                        aria-hidden
                        className={`size-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                        strokeWidth={2.5}
                      />
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          {...panelMotion}
                          onMouseEnter={cancelClose}
                          style={{ width: UTILITY_PANEL_WIDTH, marginLeft: -UTILITY_ARROW_LEFT }}
                          className="absolute left-1/2 top-full pt-3.5"
                        >
                          <MenuPanel
                            menu={menu}
                            id={menuId(menu.label)}
                            arrowLeft={UTILITY_ARROW_LEFT}
                            onNavigate={closeAll}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <span aria-hidden className="h-3.5 w-px bg-white/40" />
                </div>
              );
            })}
            <Link href="/system-status" className="px-2 hover:underline">
              System Status
            </Link>
            <span aria-hidden className="h-3.5 w-px bg-white/40" />
            <span className="flex items-center gap-1.5 px-2">
              <Globe aria-hidden className="size-4" strokeWidth={1.75} />
              EN-US
            </span>
            <span aria-hidden className="h-3.5 w-px bg-white/40" />
            <Link href="/sign-in" className="flex items-center gap-1.5 px-2 hover:underline">
              <UserRound aria-hidden className="size-4" strokeWidth={1.75} />
              Sign In
            </Link>
          </div>
        </div>
      </div>

      {/* Main row */}
      <div className="mx-auto w-full max-w-[1548px] px-4 sm:px-8">
        <div ref={rowRef} className="flex h-20 items-center justify-between">
          <Logo />

          <nav
            ref={navRef}
            aria-label="Main"
            className="hidden h-full items-center xl:flex 2xl:gap-2"
            onMouseLeave={scheduleClose}
          >
            {megaMenus.map((menu) => {
              const isOpen = openMenu === menu.label;
              return (
                <button
                  key={menu.label}
                  id={`${menuId(menu.label)}-trigger`}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={menuId(menu.label)}
                  onMouseEnter={(event) => openMegaMenu(menu, event)}
                  onClick={(event) => openMegaMenu(menu, event)}
                  className={`flex h-10 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 text-[15px] font-bold transition-colors 2xl:px-3.5 2xl:text-base ${
                    isOpen ? "bg-nav-highlight text-nav-accent" : "text-nav-title hover:text-nav-accent"
                  }`}
                >
                  {menu.label}
                  <ChevronDown
                    aria-hidden
                    className={`size-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    strokeWidth={2.5}
                  />
                </button>
              );
            })}
          </nav>

          <div className="hidden items-center gap-4 xl:flex 2xl:gap-6">
            <button
              type="button"
              aria-label="Search"
              className="rounded-md p-1 text-nav-title transition-colors hover:text-nav-accent"
            >
              <Search className="size-6" strokeWidth={2.5} />
            </button>
            <Link href="#book-a-demo" className={demoButtonClass} suppressHydrationWarning>
              Book a Demo
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="inline-flex items-center justify-center rounded-md p-2 text-nav-title xl:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Desktop dropdown */}
      <AnimatePresence>
        {activeMegaMenu && (
          <motion.div
            key="mega-menu"
            {...panelMotion}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
            style={{ left: position.left, width: position.width }}
            className="absolute top-full hidden pt-4 xl:block"
          >
            <MenuPanel
              menu={activeMegaMenu}
              id={menuId(activeMegaMenu.label)}
              arrowLeft={position.arrowLeft}
              onNavigate={closeAll}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-black/5 bg-white xl:hidden"
          >
            <nav aria-label="Main" className="flex flex-col px-4 py-4 sm:px-8">
              {[...megaMenus, ...utilityMenus].map((menu) => {
                const isOpen = openMobileMenu === menu.label;
                return (
                  <div key={menu.label} className="border-b border-nav-line">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenMobileMenu(isOpen ? null : menu.label)}
                      className={`flex w-full items-center justify-between px-2 py-3 text-base font-bold ${
                        isOpen ? "text-nav-accent" : "text-nav-title"
                      }`}
                    >
                      {menu.label}
                      <ChevronDown
                        aria-hidden
                        className={`size-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="grid gap-5 px-2 pb-4 sm:grid-cols-2">
                            {menu.sections.map((section) => (
                              <div key={section.title}>
                                <p className="mb-1 flex items-center gap-2.5 text-[15px] font-bold text-nav-heading">
                                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-nav-highlight">
                                    <section.icon
                                      aria-hidden
                                      className="size-4.5 text-nav-accent"
                                      strokeWidth={1.75}
                                    />
                                  </span>
                                  {section.title}
                                </p>
                                <ul>
                                  {section.items.map((entry) => (
                                    <li key={entry.label}>
                                      {entry.href ? (
                                        <Link
                                          href={entry.href}
                                          onClick={closeAll}
                                          className="flex min-h-11 items-center text-[15px] text-nav-title hover:text-nav-accent"
                                        >
                                          {entry.label}
                                        </Link>
                                      ) : (
                                        <span className="flex min-h-11 items-center justify-between gap-3 text-[15px] text-nav-pending">
                                          {entry.label}
                                          <PendingBadge />
                                        </span>
                                      )}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <Link
                href="/system-status"
                onClick={closeAll}
                className="border-b border-nav-line px-2 py-3 text-base font-bold text-nav-title"
              >
                System Status
              </Link>

              <div className="mt-4 flex flex-col gap-4">
                <div className="flex items-center justify-between px-2 text-[15px] text-nav-title">
                  <Link href="/sign-in" onClick={closeAll} className="flex items-center gap-1.5 font-bold">
                    <UserRound aria-hidden className="size-4" />
                    Sign In
                  </Link>
                  <span className="flex items-center gap-1.5">
                    <Globe aria-hidden className="size-4" strokeWidth={1.75} />
                    EN-US
                  </span>
                </div>
                <Link href="#book-a-demo" onClick={closeAll} className={demoButtonClass} suppressHydrationWarning>
                  Book a Demo
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
