import type { Metadata } from "next";

import ReactQueryProvider from "@/Lib/ReactQueryProvider";
import { QueryClient } from "@tanstack/react-query";
import { dehydrate } from "@tanstack/react-query";
import { getData } from "@/service/data";
import { Exo_2 } from "next/font/google";

const exo = Exo_2({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-exo",
});

export const metadata: Metadata = {
  title: "Admin Dashboard - Alien Chronicles",
  description:
    "Admin panel for managing alien encounters, stories, and cosmic content. Administrative access to the Alien Chronicles database.",
  generator: "Next.js",
  applicationName: "Alien Chronicles Admin",
  referrer: "origin-when-cross-origin",
  keywords: [
    "Admin",
    "Dashboard",
    "Alien",
    "Content Management",
    "Database",
    "UFO",
    "Space",
    "Extraterrestrial",
  ],
  authors: [{ name: "Daniel Wolff" }],
  creator: "Daniel Wolff",
  publisher: "Daniel Wolff",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default async function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["mydata"],
    queryFn: getData,
  });

  const dehydratedState = dehydrate(queryClient);

  return (
    <div className={`${exo.variable} font-sans`}>
      <ReactQueryProvider dehydratedState={dehydratedState}>
        {children}
      </ReactQueryProvider>
    </div>
  );
}
