"use client";
import React, { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { X, Menu } from "lucide-react";

const Nav = () => {
  const navRef = useRef<HTMLElement>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (navRef.current) {
      // Always keep nav visible with smooth entrance animation
      gsap.fromTo(
        navRef.current,
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" }
      );
    }
  }, [pathname]);

  const handleLinkClick = (e: React.MouseEvent) => {
    const target = e.currentTarget as HTMLAnchorElement;
    const targetHref = target.getAttribute("href") || "";

    // Close mobile menu when link is clicked
    setIsMobileMenuOpen(false);

    // Determine animation type based on current page and target
    const isGoingToHome = targetHref === "/";
    const isComingFromHome = pathname === "/";
    const isContentToContent = pathname !== "/" && targetHref !== "/";

    if (isContentToContent) {
      // Instant switching between content pages
      window.location.href = targetHref;
      return;
    }

    if (isGoingToHome) {
      // Ease-out animation when going back to home
      gsap.to(document.body, {
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        onComplete: () => {
          window.location.href = targetHref;
        },
      });
    } else if (isComingFromHome) {
      // Fade-in animation when going from home to content page
      gsap.to(document.body, {
        opacity: 0.3,
        duration: 0.4,
        ease: "power2.in",
        onComplete: () => {
          window.location.href = targetHref;
        },
      });
    }

    // Prevent default navigation
    e.preventDefault();
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-[60] flex items-center justify-between px-4 lg:px-6 py-3 lg:py-4 bg-transparent"
      >
        {/* Desktop Navigation - Hidden on mobile */}
        <div className="hidden lg:flex items-center animated-border">
          <div className="flex items-center space-x-4 px-4 py-1 backdrop-blur-md bg-black/60 rounded-4xl">
            <Link
              href="/Beyond"
              onClick={handleLinkClick}
              className={`px-4 py-2 rounded-lg transition-all duration-300 text-white ${
                pathname === "/Beyond"
                  ? "font-bold text-cyan-300 shadow-[0_0_15px_rgba(0,255,255,0.5)] bg-white/5"
                  : "hover:bg-white/10"
              }`}
            >
              Beyond
            </Link>
            <Link
              href="/Story"
              onClick={handleLinkClick}
              className={`px-4 py-2 rounded-lg transition-all duration-300 text-white ${
                pathname === "/Story"
                  ? "font-bold text-cyan-300 shadow-[0_0_15px_rgba(0,255,255,0.5)] bg-white/5"
                  : "hover:bg-white/10"
              }`}
            >
              Story
            </Link>
            <Link
              href="/Alien"
              onClick={handleLinkClick}
              className={`px-4 py-2 rounded-lg transition-all duration-300 text-white ${
                pathname === "/Alien"
                  ? "font-bold text-cyan-300 shadow-[0_0_15px_rgba(0,255,255,0.5)] bg-white/5"
                  : "hover:bg-white/10"
              }`}
            >
              Alien
            </Link>
            <Link
              href="/Universe"
              onClick={handleLinkClick}
              className={`px-4 py-2 rounded-lg transition-all duration-300 text-white ${
                pathname === "/Universe"
                  ? "font-bold text-cyan-300 shadow-[0_0_15px_rgba(0,255,255,0.5)] bg-white/5"
                  : "hover:bg-white/10"
              }`}
            >
              Universe
            </Link>
          </div>
        </div>

        {/* Mobile Navigation Button */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={toggleMobileMenu}
            className="p-2 rounded-lg backdrop-blur-md bg-black/30 border border-white/30 text-white hover:bg-white/10 transition-all duration-200"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Login Link (Desktop and Mobile) */}
        <div className="animated-border">
          <Link
            href="/login"
            onClick={handleLinkClick}
            className={`block px-5 py-2 text-sm rounded-4xl transition-all duration-300 backdrop-blur-md bg-black/60 text-white ${
              pathname === "/login"
                ? "font-bold text-purple-300 shadow-[0_0_15px_rgba(192,132,252,0.6)]"
                : "hover:bg-white/20"
            }`}
          >
            Login
          </Link>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-[70] bg-black/80 backdrop-blur-lg">
          <div className="absolute top-4 right-4">
            <button
              onClick={toggleMobileMenu}
              className="p-3 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-all duration-200"
            >
              <X size={24} />
            </button>
          </div>

          <div className="flex flex-col items-center justify-center h-full space-y-6 px-6">
            <Link
              href="/Beyond"
              onClick={handleLinkClick}
              className={`w-full max-w-xs text-center px-6 py-4 text-xl rounded-lg transition-all duration-200 text-white ${
                pathname === "/Beyond"
                  ? "font-bold text-cyan-300 bg-white/10"
                  : "hover:bg-white/10"
              }`}
            >
              Beyond
            </Link>
            <Link
              href="/Story"
              onClick={handleLinkClick}
              className={`w-full max-w-xs text-center px-6 py-4 text-xl rounded-lg transition-all duration-200 text-white ${
                pathname === "/Story"
                  ? "font-bold text-cyan-300 bg-white/10"
                  : "hover:bg-white/10"
              }`}
            >
              Story
            </Link>
            <Link
              href="/Alien"
              onClick={handleLinkClick}
              className={`w-full max-w-xs text-center px-6 py-4 text-xl rounded-lg transition-all duration-200 text-white ${
                pathname === "/Alien"
                  ? "font-bold text-cyan-300 bg-white/10"
                  : "hover:bg-white/10"
              }`}
            >
              Alien
            </Link>
            <Link
              href="/Universe"
              onClick={handleLinkClick}
              className={`w-full max-w-xs text-center px-6 py-4 text-xl rounded-lg transition-all duration-200 text-white ${
                pathname === "/Universe"
                  ? "font-bold text-cyan-300 bg-white/10"
                  : "hover:bg-white/10"
              }`}
            >
              Universe
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default Nav;