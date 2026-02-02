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

const BeyondPage = () => {
  const { data, isLoading } = useQuery<Names[]>({
    queryKey: ["mydata"],
    queryFn: getData,
  });

  const beyondData: Names | undefined = data?.find(item => item.name === "Beyond");
  let parsedContent: ContentItem[] = [];
  
  // Parse the content field if it exists
  if (beyondData?.content) {
    try {
      parsedContent = JSON.parse(beyondData.content) as ContentItem[];
    } catch (error) {
      console.error("Error parsing Beyond content:", error);
    }
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 md:p-8">
      <div className="max-w-7xl w-full flex flex-col lg:flex-row min-h-[500px] lg:min-h-[750px] gap-4 lg:gap-8 border-4 lg:border-8 border-white">
        {/* Image Section */}
        <div className="beyond-background rounded-xl p-4 lg:p-6 min-h-[300px] lg:min-h-[600px] w-full lg:w-2/5 shadow-2xl border border-white/10">
          {/* Background image container */}
        </div>
        
        {/* Content Section */}
        <div className="flex-1 flex flex-col justify-start px-4 lg:px-8 py-4 lg:py-6 max-h-none lg:max-h-[600px] overflow-y-auto">
          <div className="space-y-4 lg:space-y-6">
            {isLoading ? (
              <p className="text-white text-center">Loading content...</p>
            ) : (
              <div className="space-y-4 lg:space-y-6">
                <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold mb-4 lg:mb-8 text-orange-400 sticky top-0 backdrop-blur-sm py-2 lg:py-4 z-10 text-center lg:text-left">
                  {beyondData?.paragraph || parsedContent[0]?.headline || "Alien Encounter"}
                </h1>
                
                <div className="space-y-4 lg:space-y-6">
                  {beyondData ? (
                    <div className="space-y-4 lg:space-y-6">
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
                        Explore the mysteries that lie beyond our known universe. Discover new worlds, new civilizations, and new possibilities that await in the infinite cosmos.
                      </h2>
                      <p className="text-base lg:text-xl text-white leading-relaxed">
                        Journey with us through uncharted territories of space, where the impossible becomes possible and the unknown beckons with endless wonder.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeyondPage;
