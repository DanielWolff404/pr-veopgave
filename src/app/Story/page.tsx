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

const StoryPage = () => {
  const { data, isLoading } = useQuery<Names[]>({
    queryKey: ["mydata"],
    queryFn: getData,
  });

  const storyData: Names | undefined = data?.find(item => item.name === "Story");
  let parsedContent: ContentItem[] = [];
  
  // Parse the content field if it exists
  if (storyData?.content) {
    try {
      parsedContent = JSON.parse(storyData.content) as ContentItem[];
    } catch (error) {
      console.error("Error parsing Story content:", error);
    }
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-8">
      <div className="max-w-7xl w-full flex flex-row min-h-[750px] gap-8 border-8 border-white ">
        {/* Image Section */}
        <div className="story-background rounded-xl p-6 min-h-[600px] w-2/5 shadow-2xl border border-white/10">
          {/* Background image container */}
        </div>
        
        {/* Content Section */}
        <div className="flex-1 flex flex-col justify-start px-8 py-6 max-h-[600px] overflow-y-auto">
          <div className="space-y-6">
            <h1 className="text-6xl font-bold mb-8 text-orange-400 sticky top-0  backdrop-blur-sm py-4 z-10">
                 Alien News
            </h1>
            
            <div className="space-y-6">
              {isLoading ? (
                <p className="text-white">Loading content...</p>
              ) : storyData ? (
                <div className="space-y-6">
                  <h2 className="text-2xl text-yellow-400 mb-6 leading-relaxed font-light">
                    {storyData.paragraph || parsedContent[0]?.headline || "Alien News"}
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
                    Learn about our journey through space and time. From humble beginnings to extraordinary adventures that shaped our understanding of the cosmos.
                  </h2>
                  <p className="text-xl text-white leading-relaxed">
                    Every great adventure begins with a single step into the unknown. Our story is one of courage, discovery, and the relentless pursuit of knowledge.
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

export default StoryPage;
