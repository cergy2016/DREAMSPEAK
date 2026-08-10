import React, { useState } from 'react';
import { Search, Filter, Play, BookOpen } from 'lucide-react';
import { Story } from '../types';

interface LibraryViewProps {
  stories: Story[];
  onOpenStoryDetail: (id: string) => void;
  onSelectStory: (id: string) => void;
}

export const LibraryView: React.FC<LibraryViewProps> = ({
  stories,
  onOpenStoryDetail,
  onSelectStory,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['all', 'Classic Fiction', 'Horror & Mystery', 'Fairy Tales', 'Drama'];
  const levels = ['all', 'A2', 'B1', 'B2', 'C1', 'C2'];

  const filteredStories = stories.filter((story) => {
    const matchesCategory = selectedCategory === 'all' || story.category === selectedCategory;
    const matchesLevel = selectedLevel === 'all' || story.level === selectedLevel;
    const matchesSearch =
      searchQuery.trim() === '' ||
      story.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.desc.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesLevel && matchesSearch;
  });

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-6 pb-32 animate-fadeIn space-y-6">
      {/* Header */}
      <div className="border-b border-[#1A1A1A]/15 dark:border-white/15 pb-4">
        <span className="text-[10px] tracking-[0.25em] font-bold text-[#C5A059] dark:text-[#E8C16A] uppercase block mb-0.5">
          The Literary Collection
        </span>
        <h1 className="font-serif text-3xl font-bold text-[#1A1A1A] dark:text-[#F7F5F2]">Story Archive</h1>
        <p className="text-xs text-[#555555] dark:text-[#A0A8C0] mt-1">
          Hand-crafted slow narration stories designed for English listening practice.
        </p>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-[#888888] dark:text-[#A0A8C0] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by title, author, or keyword..."
          className="w-full bg-[#FFFFFF] dark:bg-[#161B2E] border border-[#1A1A1A]/20 dark:border-white/10 focus:border-[#1A1A1A] dark:focus:border-[#E8C16A] rounded-xl pl-10 pr-4 py-3 text-xs text-[#1A1A1A] dark:text-[#F7F5F2] placeholder-[#888888] dark:placeholder-[#A0A8C0]/60 outline-none transition-all duration-200 shadow-sm"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="text-xs text-[#888888] dark:text-[#A0A8C0] hover:text-[#1A1A1A] dark:hover:text-[#F7F5F2] absolute right-3.5 top-1/2 -translate-y-1/2 font-bold uppercase active:scale-95 transition-all"
          >
            Clear
          </button>
        )}
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap active:scale-95 transition-all duration-200 border ${
                isSelected
                  ? 'bg-[#1A1A1A] dark:bg-[#E8C16A] text-[#F7F5F2] dark:text-[#0D0F18] border-[#1A1A1A] dark:border-[#E8C16A] shadow-sm'
                  : 'bg-[#FFFFFF] dark:bg-[#161B2E] border-[#1A1A1A]/15 dark:border-white/10 text-[#555555] dark:text-[#A0A8C0] hover:border-[#1A1A1A] dark:hover:border-[#E8C16A]'
              }`}
            >
              {cat === 'all' ? 'All Genres' : cat}
            </button>
          );
        })}
      </div>

      {/* Level Filter Bar */}
      <div className="flex items-center gap-2 text-xs text-[#555555] dark:text-[#A0A8C0] font-bold uppercase tracking-wider">
        <Filter className="w-3.5 h-3.5 text-[#C5A059] dark:text-[#E8C16A]" />
        <span>Target Level:</span>
        <div className="flex gap-1.5">
          {levels.map((lvl) => (
            <button
              key={lvl}
              onClick={() => setSelectedLevel(lvl)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-bold uppercase active:scale-95 transition-all duration-200 ${
                selectedLevel === lvl
                  ? 'bg-[#C5A059] dark:bg-[#E8C16A] text-[#1A1A1A] dark:text-[#0D0F18]'
                  : 'bg-[#E8E4DF] dark:bg-[#1E263D] text-[#555555] dark:text-[#A0A8C0] hover:text-[#1A1A1A] dark:hover:text-[#F7F5F2]'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Story Catalog Grid */}
      <div className="space-y-4 pt-2">
        {filteredStories.length > 0 ? (
          filteredStories.map((story) => (
            <div
              key={story.id}
              onClick={() => onOpenStoryDetail(story.id)}
              className="p-4 rounded-2xl bg-[#FFFFFF] dark:bg-[#161B2E] border border-[#1A1A1A]/15 dark:border-white/10 hover:border-[#1A1A1A] dark:hover:border-[#E8C16A] cursor-pointer active:scale-[0.99] transition-all duration-200 shadow-sm group flex flex-col sm:flex-row gap-4"
            >
              <div
                className="w-full sm:w-28 aspect-video sm:aspect-square rounded-xl bg-cover bg-center flex-shrink-0 relative overflow-hidden border border-[#1A1A1A]/10 dark:border-white/10"
                style={{ background: story.cover }}
              >
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
              </div>

              <div className="flex-1 min-w-0 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1.5 text-[10px] font-bold uppercase tracking-wider">
                    <span className="px-2 py-0.5 rounded-md bg-[#1A1A1A] dark:bg-[#1E263D] text-[#C5A059] dark:text-[#E8C16A]">
                      {story.level}
                    </span>
                    <span className="text-[#555555] dark:text-[#A0A8C0]">{story.accent}</span>
                    <span className="text-[#888888] dark:text-[#555555]">•</span>
                    <span className="text-[#555555] dark:text-[#A0A8C0]">~{story.duration} min</span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-[#1A1A1A] dark:text-[#F7F5F2] leading-tight mb-1 group-hover:text-[#C5A059] dark:group-hover:text-[#E8C16A] transition-colors">
                    {story.title}
                  </h3>
                  <p className="text-xs text-[#555555] dark:text-[#A0A8C0] italic mb-2">by {story.author}</p>
                  <p className="text-xs text-[#444444] dark:text-[#C0C8E0] leading-relaxed line-clamp-2 font-serif">
                    {story.desc}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#1A1A1A]/10 dark:border-white/10">
                  <span className="text-[11px] font-bold uppercase text-[#888888] dark:text-[#A0A8C0]">
                    {story.sections.length} {story.sections.length === 1 ? 'Chapter' : 'Chapters'}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectStory(story.id);
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-[#1A1A1A] dark:bg-[#E8C16A] hover:bg-[#C5A059] dark:hover:bg-[#F5DC8F] text-[#F7F5F2] dark:text-[#0D0F18] hover:text-[#1A1A1A] text-xs font-bold uppercase tracking-wider active:scale-95 transition-all duration-200 flex items-center gap-1.5 shadow-sm"
                  >
                    <Play className="w-3 h-3 fill-current text-[#C5A059] dark:text-[#0D0F18] group-hover:text-[#1A1A1A]" />
                    <span>Listen</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12 p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#161B2E] border border-[#1A1A1A]/15 dark:border-white/10 shadow-sm">
            <BookOpen className="w-10 h-10 text-[#888888] dark:text-[#A0A8C0] mx-auto mb-3" />
            <h3 className="font-serif text-lg text-[#1A1A1A] dark:text-[#F7F5F2] font-bold">No stories found</h3>
            <p className="text-xs text-[#555555] dark:text-[#A0A8C0] mt-1">Try clearing filters or changing your search terms.</p>
          </div>
        )}
      </div>
    </div>
  );
};
