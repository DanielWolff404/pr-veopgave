'use client';

import { usePathname } from 'next/navigation';
import Nav from './nav';

const ConditionalNav = () => {
  const pathname = usePathname();
  
  // Hide nav on admin and login pages
  const hideNavRoutes = ['/admin', '/login'];
  const shouldHideNav = hideNavRoutes.some(route => pathname.startsWith(route));
  
  if (shouldHideNav) {
    return null;
  }
  
  return <Nav />;
};

export default ConditionalNav;
