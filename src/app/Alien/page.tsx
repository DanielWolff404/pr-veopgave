'use client';
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { getData, Names } from '@/service/data';

interface ContentItem {
  headline?: string;
  text: string;
}

interface ParsedDescription {
  paragraph: string;
  content: ContentItem[];
}

const AlienPage = () => {
  const { data, isLoading } = useQuery<Names[]>({
    queryKey: ["mydata"],
    queryFn: getData,
  });

  const alienData: Names | undefined = data?.find(item => item.name === "Alien");
  let parsedContent: ContentItem[] = [];
  
  // Parse the content field if it exists
  if (alienData?.content) {
    try {
      parsedContent = JSON.parse(alienData.content) as ContentItem[];
    } catch (error) {
      console.error("Error parsing Alien content:", error);
    }
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 md:p-8">
      <div className="max-w-7xl w-full flex flex-col lg:flex-row min-h-[500px] lg:min-h-[750px] gap-4 lg:gap-8 border-4 lg:border-8 border-white">
        {/* Image Section */}
        <div className="alien-background rounded-xl p-4 lg:p-6 min-h-[300px] lg:min-h-[600px] w-full lg:w-2/5 shadow-2xl border border-white/10">
          {/* Background image container */}
        </div>
        
        {/* Content Section */}
        <div className="flex-1 flex flex-col justify-start px-4 lg:px-8 py-4 lg:py-6 max-h-none lg:max-h-[600px] overflow-y-auto">
          <div className="space-y-4 lg:space-y-6">
            <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold mb-4 lg:mb-8 text-orange-400 sticky top-0 backdrop-blur-sm py-2 lg:py-4 z-10 text-center lg:text-left">
              Alien Technology
            </h1>
            
            <div className="space-y-4 lg:space-y-6">
              {isLoading ? (
                <p className="text-white text-center">Loading content...</p>
              ) : alienData ? (
                <div className="space-y-4 lg:space-y-6">
                  <h2 className="text-lg md:text-xl lg:text-2xl text-yellow-400 mb-4 lg:mb-6 leading-relaxed font-light text-center lg:text-left">
                    {alienData.paragraph || parsedContent[0]?.headline || "Alien Encounters"}
                  </h2>
                  
                  {parsedContent && parsedContent.map((item: ContentItem, index: number) => (
                    <div key={index} className="space-y-3 lg:space-y-4">
                      {item.headline && (
                        <h3 className="text-lg md:text-xl text-yellow-400 font-semibold mb-2 text-center lg:text-left">
                          {item.headline}
                        </h3>
                      )}
                      <div 
                        className="text-white leading-relaxed text-base lg:text-lg text-left"
                        dangerouslySetInnerHTML={{ __html: item.text }}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-3 lg:space-y-4 text-center lg:text-left">
                  <h2 className="text-lg md:text-xl lg:text-2xl text-yellow-400 mb-4 lg:mb-6 leading-relaxed font-light">
                    Discover the fascinating world of extraterrestrial life and their advanced civilizations. Explore the mysteries of alien technology and culture.
                  </h2>
                  <p className="text-base lg:text-xl text-white leading-relaxed">
                    From distant galaxies come beings of incredible intelligence and technology. Their presence challenges everything we thought we knew about life in the universe.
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

export default AlienPage;
