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
    <div className="min-h-screen w-full flex items-center justify-center p-8">
      <div className="max-w-7xl w-full flex flex-row min-h-[750px] gap-8 border-8 border-white ">
        {/* Image Section */}
        <div className="alien-background rounded-xl p-6 min-h-[600px] w-2/5 shadow-2xl border border-white/10">
          {/* Background image container */}
        </div>
        
        {/* Content Section */}
        <div className="flex-1 flex flex-col justify-start px-8 py-6 max-h-[600px] overflow-y-auto">
          <div className="space-y-6">
            <h1 className="text-6xl font-bold mb-8 text-orange-400 sticky top-0 backdrop-blur-sm py-4 z-10">
              Alien Technology
            </h1>
            
            <div className="space-y-6">
              {isLoading ? (
                <p className="text-white">Loading content...</p>
              ) : alienData ? (
                <div className="space-y-6">
                  <h2 className="text-2xl text-yellow-400 mb-6 leading-relaxed font-light">
                    {alienData.paragraph || parsedContent[0]?.headline || "Alien Encounters"}
                  </h2>
                  
                  {parsedContent && parsedContent.map((item: ContentItem, index: number) => (
                    <div key={index} className="space-y-4">
                      {item.headline && (
                        <h3 className="text-xl text-yellow-400 font-semibold mb-2">
                          {item.headline}
                        </h3>
                      )}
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
                    Discover the fascinating world of extraterrestrial life and their advanced civilizations. Explore the mysteries of alien technology and culture.
                  </h2>
                  <p className="text-xl text-white leading-relaxed">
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
