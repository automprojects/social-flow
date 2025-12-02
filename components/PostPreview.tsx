import React, { useState } from 'react';
import { PostPreviewProps } from '../types';
import { Heart, MessageCircle, Repeat, Share, MoreHorizontal, User, Smartphone, Monitor } from 'lucide-react';
import { formatDate, cn } from '../lib/utils';

export const PostPreview: React.FC<PostPreviewProps> = ({ content, wordCount, characterCount }) => {
  const [device, setDevice] = useState<'mobile' | 'desktop'>('mobile');

  return (
    <div className="flex flex-col h-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 lg:p-6 overflow-hidden transition-colors duration-300">
      
      <div className="flex items-center justify-between mb-6 shrink-0">
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-white tracking-tight">Live Preview</h2>
        <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-lg">
          <button 
            onClick={() => setDevice('mobile')}
            className={cn(
              "p-1.5 rounded-md transition-all",
              device === 'mobile' ? "bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white shadow-sm" : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
            )}
            title="Mobile View"
          >
            <Smartphone size={16} />
          </button>
          <button 
             onClick={() => setDevice('desktop')}
             className={cn(
               "p-1.5 rounded-md transition-all",
               device === 'desktop' ? "bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white shadow-sm" : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
             )}
             title="Desktop View"
          >
            <Monitor size={16} />
          </button>
        </div>
      </div>

      <div className="flex-1 flex justify-center overflow-y-auto custom-scrollbar p-2">
        <div className={cn(
          "bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden transition-all duration-300 ease-in-out flex flex-col shadow-xl shrink-0 h-fit",
          device === 'mobile' ? "w-[340px] min-h-[400px]" : "w-full max-w-xl min-h-[300px]"
        )}>
          
          {/* Social Post Header */}
          <div className="p-4 flex items-start gap-3">
            <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center shrink-0">
              <User className="text-white opacity-80" size={20} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-bold text-zinc-900 dark:text-white text-base leading-tight">Your Name</span>
                  <span className="text-zinc-500 text-sm">@username</span>
                </div>
                <MoreHorizontal className="text-zinc-400 dark:text-zinc-500" size={18} />
              </div>
            </div>
          </div>

          {/* Post Content */}
          <div className="px-4 pb-2 text-zinc-900 dark:text-white/90 text-[15px] leading-relaxed break-words whitespace-pre-wrap">
             <div 
               className="prose prose-zinc dark:prose-invert prose-p:my-2 prose-headings:my-2 prose-ul:my-2 prose-ol:my-2 max-w-none prose-sm"
               dangerouslySetInnerHTML={{ __html: content || '<p class="text-zinc-400 dark:text-zinc-600 italic">Start typing to preview...</p>' }} 
             />
          </div>

          {/* Post Footer/Stats */}
          <div className="px-4 py-3 border-b border-zinc-100 dark:border-zinc-800/50 mt-auto">
             <span className="text-zinc-500 text-sm hover:underline cursor-pointer">{formatDate(new Date())}</span>
             <span className="text-zinc-500 text-sm"> · </span>
             <span className="text-zinc-900 dark:text-white font-semibold text-sm">Twitter for iPhone</span>
          </div>

          <div className="px-4 py-3 flex items-center justify-between text-zinc-500 border-t border-zinc-100 dark:border-zinc-800/50">
            <button className="flex items-center gap-1 group hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
              <div className="p-2 rounded-full group-hover:bg-blue-500/10">
                <MessageCircle size={18} />
              </div>
              <span className="text-xs sm:text-sm">24</span>
            </button>
             <button className="flex items-center gap-1 group hover:text-green-500 dark:hover:text-green-400 transition-colors">
              <div className="p-2 rounded-full group-hover:bg-green-500/10">
                <Repeat size={18} />
              </div>
              <span className="text-xs sm:text-sm">12</span>
            </button>
             <button className="flex items-center gap-1 group hover:text-pink-500 dark:hover:text-pink-400 transition-colors">
              <div className="p-2 rounded-full group-hover:bg-pink-500/10">
                <Heart size={18} />
              </div>
              <span className="text-xs sm:text-sm">148</span>
            </button>
             <button className="flex items-center gap-1 group hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
              <div className="p-2 rounded-full group-hover:bg-blue-500/10">
                <Share size={18} />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Live Stats */}
      <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-2 gap-4 shrink-0">
        <div className="bg-zinc-100 dark:bg-zinc-800/50 p-3 rounded-lg text-center transition-colors">
          <div className="text-2xl font-bold text-indigo-500 dark:text-indigo-400">{characterCount}</div>
          <div className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Characters</div>
        </div>
         <div className="bg-zinc-100 dark:bg-zinc-800/50 p-3 rounded-lg text-center transition-colors">
          <div className="text-2xl font-bold text-indigo-500 dark:text-indigo-400">{wordCount}</div>
          <div className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Words</div>
        </div>
      </div>

    </div>
  );
};