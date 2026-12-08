import React, { useEffect, useState } from 'react';
import { Play, X, ChevronLeft, ChevronRight, Image as ImageIcon, Video, Sparkles } from 'lucide-react';
import PageHero from './home/PageHero';
import { galleryData, galleryVideos } from '../data/galleryData';

const GALLERY_TABS = [
  { id: 'photos', label: 'Photos', Icon: ImageIcon },
  { id: 'videos', label: 'Videos', Icon: Video },
  { id: 'moments', label: 'Moments', Icon: Sparkles },
];

export default function GalleryPage() {
  const [activeTab, setActiveTab] = useState('photos');
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);

  const visiblePhotos = galleryData.filter((item) => item.tab === activeTab);

  useEffect(() => {
    if (selectedPhotoIndex === null && !selectedVideo) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedPhotoIndex(null);
        setSelectedVideo(null);
      } else if (selectedPhotoIndex !== null && visiblePhotos.length > 0) {
        if (e.key === 'ArrowRight') {
          setSelectedPhotoIndex((prev) => (prev + 1) % visiblePhotos.length);
        } else if (e.key === 'ArrowLeft') {
          setSelectedPhotoIndex((prev) => (prev - 1 + visiblePhotos.length) % visiblePhotos.length);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPhotoIndex, selectedVideo, visiblePhotos.length]);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setSelectedPhotoIndex(null);
    setSelectedVideo(null);
  };

  const activePhoto =
    selectedPhotoIndex !== null && visiblePhotos[selectedPhotoIndex]
      ? visiblePhotos[selectedPhotoIndex]
      : null;

  return (
    <>
      <PageHero
        ariaLabel="Lighthouse gallery"
        image="/assets/Common/images/waterPark.webp"
        imageAlt="Lighthouse Waterpark waterfall pool and lush green surroundings"
        imagePosition="center center"
        titleLine1="Gallery"
        subtitle="Real snapshots, rides, and sunny memories at Mansar."
        heightClass="h-[168px] sm:h-[214px]"
      />

      <section
        aria-label="Gallery media filter and grid"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-4 sm:mt-6"
      >
        {/* Filter Pills: Photos | Videos | Moments */}
        <div
          role="tablist"
          aria-label="Gallery categories"
          className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1"
        >
          {GALLERY_TABS.map((tab) => {
            const { id, label } = tab;
            const TabIcon = tab.Icon;
            const isSelected = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleTabChange(id)}
                className={`inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 min-h-[42px] rounded-full text-[13px] font-heading font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#087FC5] text-white shadow-[0_6px_14px_rgba(8,127,197,0.28)]'
                    : 'bg-white text-[#063B70] border border-[#D6EAF8] hover:bg-[#F3FAFF]'
                }`}
              >
                <TabIcon className="w-4 h-4" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Videos Grid */}
        {activeTab === 'videos' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 mt-4">
            {galleryVideos.map((video) => (
              <button
                key={video.id}
                type="button"
                onClick={() => setSelectedVideo(video)}
                className="group bg-white rounded-[16px] overflow-hidden shadow-[0_8px_22px_rgba(6,59,112,0.08)] border border-[#D6EAF8] text-left hover:border-[#20A9E8] transition-colors cursor-pointer flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#063B70]">
                  <img
                    src={video.poster}
                    alt={video.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#063B70]/25 group-hover:bg-[#063B70]/35 transition-colors flex items-center justify-center"
                  >
                    <span className="w-12 h-12 rounded-full bg-[#FFD600] text-[#063B70] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                  </div>
                  <span className="absolute top-2.5 left-2.5 bg-[#063B70]/85 text-white text-[10.5px] font-heading font-bold px-2.5 py-1 rounded-full">
                    {video.durationLabel}
                  </span>
                </div>
                <div className="p-3.5">
                  <h2 className="font-heading font-bold text-[14px] text-[#063B70] leading-tight">
                    {video.title}
                  </h2>
                  <p className="text-[12px] text-[#66839D] mt-1 leading-snug">
                    {video.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        ) : (
          /* Photos & Moments Grid */
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 mt-4">
            {visiblePhotos.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedPhotoIndex(idx)}
                aria-label={`Open photo: ${item.title}`}
                className="group relative aspect-[4/3] rounded-[14px] overflow-hidden shadow-[0_8px_20px_rgba(6,59,112,0.09)] bg-[#063B70] text-left cursor-pointer"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#063B70]/80 via-transparent to-transparent"
                />
                <div className="absolute inset-x-2.5 bottom-2">
                  <span className="inline-block text-[10px] font-semibold text-[#FFD600] uppercase tracking-wider">
                    {item.category}
                  </span>
                  <p className="font-heading font-bold text-[12px] sm:text-[13px] text-white leading-tight truncate">
                    {item.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Accessible Photo Lightbox Viewer */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#063B70]/92 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedPhotoIndex(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-white rounded-[22px] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[#063B70] aspect-[16/10] sm:aspect-[16/9] flex items-center justify-center">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="w-full h-full object-contain"
              />

              <button
                type="button"
                onClick={() => setSelectedPhotoIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 text-[#063B70] flex items-center justify-center shadow-md hover:bg-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setSelectedPhotoIndex(
                        (selectedPhotoIndex - 1 + visiblePhotos.length) % visiblePhotos.length,
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#063B70] flex items-center justify-center shadow-md hover:bg-white cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setSelectedPhotoIndex((selectedPhotoIndex + 1) % visiblePhotos.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#063B70] flex items-center justify-center shadow-md hover:bg-white cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-4 sm:p-5 flex items-start justify-between gap-4">
              <div>
                <span className="text-[11px] font-heading font-bold uppercase tracking-wider text-[#087FC5]">
                  {activePhoto.category}
                </span>
                <h2 className="font-heading font-bold text-base sm:text-lg text-[#063B70]">
                  {activePhoto.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#66839D] mt-0.5">{activePhoto.caption}</p>
              </div>
              <span className="text-xs font-semibold text-[#66839D] shrink-0">
                {selectedPhotoIndex + 1} / {visiblePhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Accessible Video Player Modal */}
      {selectedVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedVideo.title}
          className="fixed inset-0 z-50 bg-[#063B70]/92 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-white rounded-[22px] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-black aspect-video">
              <video
                src={selectedVideo.src}
                poster={selectedVideo.poster}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              />
              <button
                type="button"
                onClick={() => setSelectedVideo(null)}
                aria-label="Close video player"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 text-[#063B70] flex items-center justify-center shadow-md hover:bg-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 sm:p-5">
              <h2 className="font-heading font-bold text-base sm:text-lg text-[#063B70]">
                {selectedVideo.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#66839D] mt-0.5">{selectedVideo.description}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
