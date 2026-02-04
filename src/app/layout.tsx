import type { Metadata } from "next";
import "./globals.css";
import ReactQueryProvider from "@/Lib/ReactQueryProvider";
import { QueryClient } from "@tanstack/react-query";
import { dehydrate } from "@tanstack/react-query";
import { getData } from "@/service/data";
import { Exo_2 } from "next/font/google";
import ConditionalNav from "@/components/ConditionalNav";
import Footer from "@/components/footer";

const exo = Exo_2({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-exo",
});

export const metadata: Metadata = {
  title: "Alien Chronicles - Beyond the Stars",
  description:
    "Explore alien encounters, cosmic stories, and mysteries beyond our universe. Journey through space with extraterrestrial tales and discoveries.",
  generator: "Next.js",
  applicationName: "Alien Chronicles",
  referrer: "origin-when-cross-origin",
  keywords: [
    "Alien",
    "UFO",
    "Space",
    "Extraterrestrial",
    "Cosmic",
    "Universe",
    "Science Fiction",
    "Mysteries",
    "Beyond",
    "Stories",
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

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["mydata"],
    queryFn: getData,
  });

  const dehydratedState = dehydrate(queryClient);

  return (
    <html lang="en" className={exo.variable}>
      <body>
        <ReactQueryProvider dehydratedState={dehydratedState}>
          <ConditionalNav />
          {children}
        </ReactQueryProvider>
        <Footer />
      </body>
    </html>
  );
}
