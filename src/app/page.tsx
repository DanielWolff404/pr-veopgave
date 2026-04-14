"use client";

import Link from "next/link";
import { getData } from "@/service/data";
import { useQuery } from "@tanstack/react-query";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import Greeting from "@/components/Greeting";

const page = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoDivRef = useRef<HTMLDivElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const h2Ref = useRef<HTMLHeadingElement>(null);
  const beyondContentRef = useRef<HTMLDivElement>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["mydata"],
    queryFn: getData,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    const video = videoRef.current;
    const videoDiv = videoDivRef.current;
    const h1 = h1Ref.current;
    const h2 = h2Ref.current;
    const beyondContent = beyondContentRef.current;

    if (video && videoDiv && h1 && h2 && beyondContent) {
      // Initially hide the text elements and beyond content
      gsap.set([h1, h2], { opacity: 0, y: 50 });
      gsap.set(beyondContent, { opacity: 0, y: 100 });

      // Play the video
      video.play();

      // Listen for when video ends
      const handleVideoEnd = () => {
        // Create timeline for smooth transition
        const tl = gsap.timeline();

        // Fade out video and its container div
        tl.to([video, videoDiv], {
          opacity: 0,
          duration: 1,
          ease: "power2.inOut",
        })
          // Fade in text with slight upward motion
          .to(
            [h1, h2],
            {
              opacity: 1,
              y: 0,
              duration: 1.5,
              ease: "power2.out",
              stagger: 0.3,
            },
            "-=0.5",
          ) // Start text animation 0.5s before video fade completes
          // Keep text visible for 3 seconds, then fade out
          .to(
            [h1, h2],
            {
              opacity: 0,
              y: -50,
              duration: 1.5,
              ease: "power2.inOut",
              stagger: 0.2,
            },
            "+=3",
          ) // Wait 3 seconds after text appears, then fade out
          // Show Beyond content after text fades out
          .to(
            beyondContent,
            {
              opacity: 1,
              y: 0,
              duration: 2,
              ease: "power2.out",
            },
            "-=0.5",
          ); // Start Beyond content animation 0.5s before text fully disappears
      };

      video.addEventListener("ended", handleVideoEnd);

      // Cleanup
      return () => {
        video.removeEventListener("ended", handleVideoEnd);
      };
    }
  }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden text-white flex items-center justify-center ">
      {/* Video Container */}
      <div
        ref={videoDivRef}
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1250px] h-[720px] flex items-center justify-center z-10 opacity-70 border-10 border-white shadow-2xl"
      >
        <video
          ref={videoRef}
          className="w-fit h-full object-fit-cover "
          muted
          playsInline
        >
          <source src="/assets/intro.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
      <div className="absolute top-1/4 left-1/4 z-30">
        <Greeting />
      </div>

      {/* Text Overlays */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center z-20">
        <h1
          ref={h1Ref}
          className="absolute z-20 text-6xl md:text-8xl font-bold text-white drop-shadow-2xl text-left top-1/2 left-1/4 transform -translate-y-1/2"
        >
          Modal closed...
        </h1>
        <h2
          ref={h2Ref}
          className="absolute z-20 text-4xl md:text-6xl font-light text-white drop-shadow-2xl text-left top-1/2 left-1/4 transform -translate-y-1/2 mt-20"
        >
          The Alien stays
        </h2>
      </div>

      {/* Beyond Content - Shows after intro sequence */}
      <div
        ref={beyondContentRef}
        className="absolute inset-0 w-full h-full flex items-center justify-center p-8 z-10"
      >
        <div className="max-w-7xl w-full flex flex-row min-h-[600px] gap-8">
          {/* Image Section */}
          <div className="beyond-background rounded-xl p-6 min-h-[600px] w-2/5 shadow-2xl border border-white/10">
            {/* Background image container */}
          </div>

          {/* Content Section */}
          <div className="flex-1 flex flex-col justify-center px-8 py-6">
            <div className="space-y-6">
              <h1 className="text-6xl font-bold mb-8 text-white bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                Beyond the Stars
              </h1>
              <p className="text-2xl text-gray-200 mb-6 leading-relaxed font-light">
                Explore the mysteries that lie beyond our known universe. Discover
                new worlds, new civilizations, and new possibilities that await in
                the infinite cosmos.
              </p>
              <p className="text-xl text-gray-300 leading-relaxed">
                Journey with us through uncharted territories of space, where the
                impossible becomes possible and the unknown beckons with endless
                wonder.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default page;
