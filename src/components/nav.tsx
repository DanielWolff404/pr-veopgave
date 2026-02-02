
"use client";
import React, { useRef, useEffect,   } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import { X } from 'lucide-react';




const Nav = () => {


  const navRef = useRef<HTMLElement>(null);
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





  return (
    <nav 
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-[60] flex items-center justify-between px-6 py-4 bg-transparent"
    >
      {/* Navigation links in the middle */}
      <div className="flex items-center space-x-8 px-6 py-3 pr-10 mr-18 border-2  rounded-4xl backdrop-blur-md bg-black/30">
     
    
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

      <div>
          {/* Login Link */}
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

     

   
     

    </nav>
  )
}

export default Nav