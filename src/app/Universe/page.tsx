'use client';
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { getData, Names } from '@/service/data';

interface ContentItem {
  headline: string;
  text: string;  // Changed back to 'text' to match the database data
}

const UniversePage = () => {
  const { data, isLoading } = useQuery<Names[]>({
    queryKey: ["mydata"],
    queryFn: getData,
  });

  const universeData: Names | undefined = data?.find(item => item.name === "Universe");
  let parsedContent: ContentItem[] = [];
  
  // Parse the content field if it exists
  if (universeData?.content) {
    try {
      parsedContent = JSON.parse(universeData.content) as ContentItem[];
    } catch (error) {
      console.error("Error parsing Universe content:", error);
    }
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-8">
      <div className="max-w-7xl w-full flex flex-row min-h-[750px] gap-8 border-8 border-white ">
        {/* Image Section */}
        <div className="universe-background rounded-xl p-6 min-h-[600px] w-2/5 shadow-2xl border border-white/10">
          {/* Background image container */}
        </div>
        
        {/* Content Section */}
        <div className="flex-1 flex flex-col justify-start px-8 py-6 max-h-[600px] overflow-y-auto">
          <div className="space-y-6">
            <h1 className="text-6xl font-bold mb-8 text-orange-400 sticky top-0 backdrop-blur-sm py-4 z-10">
              Alien Case Files
            </h1>
            
            <div className="space-y-6">
              {isLoading ? (
                <p className="text-white">Loading content...</p>
              ) : universeData ? (
                <div className="space-y-6">
                  {/* Display paragraph as subtitle if it exists */}
                  {universeData.paragraph && (
                    <h2 className="text-2xl text-yellow-400 mb-6 leading-relaxed font-light">
                      {universeData.paragraph}
                    </h2>
                  )}
                  
                  {/* Display content items */}
                  {parsedContent.map((item, index) => (
                    <div key={index} className="space-y-4">
                      <h3 className="text-xl font-semibold text-orange-400">
                        {item.headline}
                      </h3>
                      <div 
                        className="text-white leading-relaxed text-lg"
                        dangerouslySetInnerHTML={{ __html: item.text }}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  <h2 className="text-2xl text-yellow-400 mb-6 leading-relaxed font-light">
                    Explore the vastness of space, galaxies, stars, and the infinite possibilities that await in the cosmic expanse of our universe.
                  </h2>
                  <p className="text-xl text-white leading-relaxed">
                    The universe contains billions of galaxies, each with billions of stars. Every point of light in the night sky represents an entire world of possibilities.
                  </p>
                </div>
              )}
              
           
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UniversePage;
