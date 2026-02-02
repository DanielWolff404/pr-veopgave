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
    <div className="min-h-screen w-full flex items-center justify-center p-8  ">
      <div className="max-w-7xl w-full flex flex-row min-h-[750px] gap-8  border-8 border-white  ">
        {/* Image Section */}
        <div className="beyond-background rounded-xl p-6 min-h-[600px] w-2/5 shadow-2xl border border-white/10">
          {/* Background image container */}
        </div>
        
        {/* Content Section */}
        <div className="flex-1 flex flex-col justify-start px-8 py-6 max-h-[600px] overflow-y-auto ">
          <div className="space-y-6">
            <h1 className="text-6xl font-bold mb-8 text-orange-400 sticky top-0  backdrop-blur-sm py-4 z-10">
                    Alien Encounter 
            </h1>
            
            <div className="space-y-6">
              {isLoading ? (
                <p className="text-white">Loading content...</p>
              ) : beyondData ? (
                <div className="space-y-6">
                  <h2 className="text-2xl text-yellow-400 mb-6 leading-relaxed font-light">
                    {beyondData.paragraph || "Alien Encounter"}
                  </h2>
                  
                  {parsedContent && parsedContent.map((item: ContentItem, index: number) => (
                    <div key={index} className="space-y-4">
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
                    Explore the mysteries that lie beyond our known universe. Discover new worlds, new civilizations, and new possibilities that await in the infinite cosmos.
                  </h2>
                  <p className="text-xl text-white leading-relaxed">
                    Journey with us through uncharted territories of space, where the impossible becomes possible and the unknown beckons with endless wonder.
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

export default BeyondPage;
