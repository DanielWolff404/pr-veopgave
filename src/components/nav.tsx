
"use client";
import React, { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import { X, Menu } from 'lucide-react';




const Nav = () => {


  const navRef = useRef<HTMLElement>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
const pathname = usePathname();










  useEffect(() => {
    if (navRef.current) {
      // Always keep nav visible with smooth entrance animation
      gsap.fromTo(navRef.current, 
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" }
      );
    }
  }, [pathname]);

  const handleLinkClick = (e: React.MouseEvent) => {
    const target = e.currentTarget as HTMLAnchorElement;
    const targetHref = target.getAttribute('href') || '';
    
    // Close mobile menu when link is clicked
    setIsMobileMenuOpen(false);
    
    // Determine animation type based on current page and target
    const isGoingToHome = targetHref === '/';
    const isComingFromHome = pathname === '/';
    const isContentToContent = pathname !== '/' && targetHref !== '/';
    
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
        }
      });
    } else if (isComingFromHome) {
      // Fade-in animation when going from home to content page
      gsap.to(document.body, {
        opacity: 0.3,
        duration: 0.4,
        ease: "power2.in",
        onComplete: () => {
          window.location.href = targetHref;
        }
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
        <div className="hidden lg:flex items-center space-x-8 px-6 py-3 pr-10 mr-18 border-2 rounded-4xl backdrop-blur-md bg-black/30">
          <Link 
            href="/Beyond"
            onClick={handleLinkClick}
            className={`px-4 py-2 rounded-lg transition-all duration-200 ${
              pathname === "/Beyond" 
                ? "font-semibold" 
                : "hover:bg-white/10"
            }`}
            style={{
              color: pathname === "/Beyond" ? "var(--activeFont, #f9f8f8)" : "#ffffff",
              backgroundColor: pathname === "/Beyond" ? "var(--activeBG, #BF532c)" : "transparent"
            }}
          >
            Beyond
          </Link>
          <Link 
            href="/Story"
            onClick={handleLinkClick}
            className={`px-4 py-2 rounded-lg transition-all duration-200 ${
              pathname === "/Story" 
                ? "font-semibold" 
                : "hover:bg-white/10"
            }`}
            style={{
              color: pathname === "/Story" ? "var(--activeFont, #f9f8f8)" : "#ffffff",
              backgroundColor: pathname === "/Story" ? "var(--activeBG, #BF532c)" : "transparent"
            }}
          >
            Story
          </Link>
          <Link 
            href="/Alien"
            onClick={handleLinkClick}
            className={`px-4 py-2 rounded-lg transition-all duration-200 ${
              pathname === "/Alien" 
                ? "font-semibold" 
                : "hover:bg-white/10"
            }`}
            style={{
              color: pathname === "/Alien" ? "var(--activeFont, #f9f8f8)" : "#ffffff",
              backgroundColor: pathname === "/Alien" ? "var(--activeBG, #BF532c)" : "transparent"
            }}
          >
            Alien
          </Link>
          <Link 
            href="/Universe"
            onClick={handleLinkClick}
            className={`px-4 py-2 rounded-lg transition-all duration-200 ${
              pathname === "/Universe" 
                ? "font-semibold"
                : "hover:bg-white/10"
            }`}
            style={{
              color: pathname === "/Universe" ? "var(--activeFont, #f9f8f8)" : "#ffffff",
              backgroundColor: pathname === "/Universe" ? "var(--activeBG, #BF532c)" : "transparent"
            }}
          >
            Universe
          </Link>  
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

        {/* Desktop Login Link */}
        <div className="hidden lg:block">
          <Link 
            href="/login"
            onClick={handleLinkClick}
            className={`px-4 py-2 rounded-lg transition-all duration-200 border border-white/30 ${
              pathname === "/login" 
                ? "font-semibold border-opacity-50" 
                : "hover:bg-white/10 hover:border-opacity-50"
            }`}
            style={{
              color: pathname === "/login" ? "var(--activeFont, #f9f8f8)" : "#ffffff",
              backgroundColor: pathname === "/login" ? "var(--activeBG, #BF532c)" : "transparent",
              borderColor: pathname === "/login" ? "var(--activeBG, #BF532c)" : "rgba(255, 255, 255, 0.3)"
            }}
          >
            Login
          </Link>
        </div>

        {/* Mobile Login Link */}
        <div className="lg:hidden">
          <Link 
            href="/login"
            onClick={handleLinkClick}
            className={`px-3 py-2 text-sm rounded-lg transition-all duration-200 border border-white/30 ${
              pathname === "/login" 
                ? "font-semibold border-opacity-50" 
                : "hover:bg-white/10 hover:border-opacity-50"
            }`}
            style={{
              color: pathname === "/login" ? "var(--activeFont, #f9f8f8)" : "#ffffff",
              backgroundColor: pathname === "/login" ? "var(--activeBG, #BF532c)" : "transparent",
              borderColor: pathname === "/login" ? "var(--activeBG, #BF532c)" : "rgba(255, 255, 255, 0.3)"
            }}
          >
            Login
          </Link>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-[70] bg-black/80 backdrop-blur-md">
          {/* Close Button */}
          <div className="absolute top-4 right-4">
            <button
              onClick={toggleMobileMenu}
              className="p-3 rounded-full backdrop-blur-md bg-black/50 border border-white/30 text-white hover:bg-white/10 transition-all duration-200 hover:scale-110"
            >
              <X size={24} />
            </button>
          </div>

          <div className="flex flex-col items-center justify-center h-full space-y-8 px-6">
            <Link 
              href="/Beyond"
              onClick={handleLinkClick}
              className={`w-full max-w-xs text-center px-6 py-4 text-xl rounded-lg transition-all duration-200 ${
                pathname === "/Beyond" 
                  ? "font-semibold" 
                  : "hover:bg-white/10"
              }`}
              style={{
                color: pathname === "/Beyond" ? "var(--activeFont, #f9f8f8)" : "#ffffff",
                backgroundColor: pathname === "/Beyond" ? "var(--activeBG, #BF532c)" : "transparent"
              }}
            >
              Beyond
            </Link>
            <Link 
              href="/Story"
              onClick={handleLinkClick}
              className={`w-full max-w-xs text-center px-6 py-4 text-xl rounded-lg transition-all duration-200 ${
                pathname === "/Story" 
                  ? "font-semibold" 
                  : "hover:bg-white/10"
              }`}
              style={{
                color: pathname === "/Story" ? "var(--activeFont, #f9f8f8)" : "#ffffff",
                backgroundColor: pathname === "/Story" ? "var(--activeBG, #BF532c)" : "transparent"
              }}
            >
              Story
            </Link>
            <Link 
              href="/Alien"
              onClick={handleLinkClick}
              className={`w-full max-w-xs text-center px-6 py-4 text-xl rounded-lg transition-all duration-200 ${
                pathname === "/Alien" 
                  ? "font-semibold" 
                  : "hover:bg-white/10"
              }`}
              style={{
                color: pathname === "/Alien" ? "var(--activeFont, #f9f8f8)" : "#ffffff",
                backgroundColor: pathname === "/Alien" ? "var(--activeBG, #BF532c)" : "transparent"
              }}
            >
              Alien
            </Link>
            <Link 
              href="/Universe"
              onClick={handleLinkClick}
              className={`w-full max-w-xs text-center px-6 py-4 text-xl rounded-lg transition-all duration-200 ${
                pathname === "/Universe" 
                  ? "font-semibold"
                  : "hover:bg-white/10"
              }`}
              style={{
                color: pathname === "/Universe" ? "var(--activeFont, #f9f8f8)" : "#ffffff",
                backgroundColor: pathname === "/Universe" ? "var(--activeBG, #BF532c)" : "transparent"
              }}
            >
              Universe
            </Link>

            {/* Mobile Login in Menu - Enhanced Design */}
            <div className="relative mt-12 w-full max-w-xs">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-orange-600 via-red-600 to-orange-800 blur-sm opacity-75"></div>
              <Link 
                href="/login"
                onClick={handleLinkClick}
                className={`relative block w-full text-center px-8 py-5 text-xl font-bold rounded-2xl transition-all duration-300 transform ${
                  pathname === "/login" 
                    ? "scale-105 shadow-2xl" 
                    : "hover:scale-105 hover:shadow-xl"
                }`}
                style={{
                  color: pathname === "/login" ? "var(--activeFont, #f9f8f8)" : "#ffffff",
                  backgroundColor: pathname === "/login" ? "var(--activeBG, #BF532c)" : "rgba(0, 0, 0, 0.8)",
                  border: `2px solid ${pathname === "/login" ? "var(--activeBG, #BF532c)" : "rgba(255, 255, 255, 0.3)"}`,
                  backdropFilter: "blur(10px)"
                }}
              >
                <span className="relative z-10">LOGIN</span>
                {pathname !== "/login" && (
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-orange-500/20 via-red-500/20 to-orange-700/20 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                )}
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Nav