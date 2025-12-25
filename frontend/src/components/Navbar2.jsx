import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar2() {
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const location = useLocation();
  const lastActiveRef = useRef("");

  // keep ids same (IMPORTANT)
  const navItems = useMemo(
    () => [
      { label: "Features", href: "#features" },
      { label: "How It Works", href: "#how" },
    ],
    []
  );

  // close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [open]);

  // smooth scroll with offset for fixed navbar
  const scrollToHash = (hash) => {
    const el = document.querySelector(hash);
    if (!el) return;

    const yOffset = -80; // navbar height offset
    const y = el.getBoundingClientRect().top + window.scrollY + yOffset;

    window.history.replaceState(null, "", hash);
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  // set active section on scroll (scroll-spy)
  useEffect(() => {
    const ids = navItems
      .map((i) => i.href.replace("#", ""))
      .filter(Boolean);

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          const next = `#${visible.target.id}`;
          lastActiveRef.current = next;
          setActiveHash(next);
        }
      },
      {
        root: null,
        threshold: [0.18, 0.28, 0.45],
        rootMargin: "-30% 0px -55% 0px",
      }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });

    // init from current hash
    if (window.location.hash) setActiveHash(window.location.hash);

    return () => obs.disconnect();
  }, [navItems]);

  const isActive = (href) => activeHash === href;

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* top glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/40 to-transparent pointer-events-none" />

      <nav className="relative border-b border-white/10 bg-black/55 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 select-none"
            aria-label="Go to home"
          >
            <div className="relative h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 grid place-items-center shadow-[0_0_30px_rgba(59,130,246,.35)]">
              <div className="absolute inset-0 rounded-xl bg-white/10 opacity-0 hover:opacity-100 transition" />
              <span className="text-white font-black text-lg">A</span>
            </div>
            <div className="leading-tight">
              <h1 className="text-white font-extrabold text-lg tracking-tight">
                AI<span className="text-blue-400">Mentor</span>
              </h1>
              <p className="text-xs text-gray-400 -mt-0.5 hidden sm:block">
                Career clarity, powered by AI
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-2">
            <div className="flex items-center gap-1 rounded-2xl border border-white/10 bg-white/5 px-2 py-1">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => scrollToHash(item.href)}
                  className={[
                    "px-4 py-2 text-sm rounded-xl transition relative",
                    isActive(item.href)
                      ? "text-white bg-white/10"
                      : "text-gray-200 hover:text-white hover:bg-white/10",
                  ].join(" ")}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                  {isActive(item.href) && (
                    <span className="absolute -bottom-[6px] left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-blue-500 to-indigo-500" />
                  )}
                </button>
              ))}
            </div>

            <Link
              to="/login"
              className="ml-3 px-4 py-2 text-sm text-gray-200 hover:text-white hover:bg-white/10 rounded-xl transition"
            >
              Sign In
            </Link>

            <Link
              to="/register"
              className="px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-[0_10px_30px_rgba(59,130,246,.25)] transition"
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <div className="relative h-4 w-5">
              <span
                className={`absolute left-0 top-0 h-[2px] w-5 bg-white transition ${
                  open ? "rotate-45 top-[7px]" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] h-[2px] w-5 bg-white transition ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 top-[14px] h-[2px] w-5 bg-white transition ${
                  open ? "-rotate-45 top-[7px]" : ""
                }`}
              />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {open && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setOpen(false)}
                className="fixed inset-0 top-20 bg-black/60 md:hidden"
              />

              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.18 }}
                className="md:hidden absolute left-0 right-0 top-20 border-b border-white/10 bg-black/85 backdrop-blur-xl"
              >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
                  <div className="grid gap-2">
                    {navItems.map((item) => (
                      <button
                        key={item.href}
                        type="button"
                        onClick={() => {
                          setOpen(false);
                          scrollToHash(item.href);
                        }}
                        className={[
                          "px-4 py-3 rounded-xl border border-white/10 text-left transition",
                          isActive(item.href)
                            ? "bg-white/10 text-white"
                            : "bg-white/5 text-gray-200 hover:text-white hover:bg-white/10",
                        ].join(" ")}
                      >
                        {item.label}
                      </button>
                    ))}

                    <div className="grid grid-cols-2 gap-2 pt-2">
                      <Link
                        to="/login"
                        className="px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-center text-gray-200 hover:text-white hover:bg-white/10 transition"
                      >
                        Sign In
                      </Link>
                      <Link
                        to="/register"
                        className="px-4 py-3 rounded-xl text-center font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 transition"
                      >
                        Sign Up
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
