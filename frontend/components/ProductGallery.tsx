'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { getImageUrl } from '@/lib/api';

interface ProductGalleryProps {
    images: string[];
    videoUrl?: string | null;
    productName: string;
}

export default function ProductGallery({ images, videoUrl, productName }: ProductGalleryProps) {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [showVideo, setShowVideo] = useState(false);

    // Combine images and video into media array
    const mediaItems = [
        ...(images || []).map((img, idx) => ({ type: 'image' as const, url: img, index: idx })),
        ...(videoUrl ? [{ type: 'video' as const, url: videoUrl, index: images?.length || 0 }] : [])
    ];

    const currentMedia = mediaItems[selectedIndex];

    const handlePrevious = () => {
        setSelectedIndex((prev) => (prev === 0 ? mediaItems.length - 1 : prev - 1));
        setShowVideo(false);
    };

    const handleNext = () => {
        setSelectedIndex((prev) => (prev === mediaItems.length - 1 ? 0 : prev + 1));
        setShowVideo(false);
    };

    const getVideoEmbedUrl = (url: string) => {
        // YouTube
        const youtubeMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/);
        if (youtubeMatch) {
            return `https://www.youtube.com/embed/${youtubeMatch[1]}`;
        }

        // Vimeo
        const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
        if (vimeoMatch) {
            return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
        }

        return url;
    };

    if (!mediaItems.length) {
        return (
            <div className="aspect-square w-full bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl flex items-center justify-center">
                <p className="text-gray-400">No media available</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {/* Main Display */}
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-gradient-to-br from-pink-50 to-rose-50 border border-pink-100 shadow-lg">
                {currentMedia.type === 'image' ? (
                    <img
                        src={getImageUrl(currentMedia.url)}
                        alt={`${productName} - Image ${selectedIndex + 1}`}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <div className="h-full w-full flex items-center justify-center">
                        {showVideo ? (
                            <iframe
                                src={getVideoEmbedUrl(currentMedia.url)}
                                className="w-full h-full"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        ) : (
                            <button
                                onClick={() => setShowVideo(true)}
                                className="flex flex-col items-center gap-4 p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                            >
                                <div className="p-6 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full">
                                    <Play className="h-12 w-12 text-white fill-white" />
                                </div>
                                <span className="text-lg font-bold text-gray-900">Play Video</span>
                            </button>
                        )}
                    </div>
                )}

                {/* Navigation Arrows */}
                {mediaItems.length > 1 && (
                    <>
                        <button
                            onClick={handlePrevious}
                            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/90 rounded-full shadow-lg hover:bg-pink-500 hover:text-white transition-all duration-300"
                            aria-label="Previous"
                        >
                            <ChevronLeft className="h-6 w-6" />
                        </button>
                        <button
                            onClick={handleNext}
                            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/90 rounded-full shadow-lg hover:bg-pink-500 hover:text-white transition-all duration-300"
                            aria-label="Next"
                        >
                            <ChevronRight className="h-6 w-6" />
                        </button>
                    </>
                )}

                {/* Media Counter */}
                <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/50 text-white text-sm rounded-full">
                    {selectedIndex + 1} / {mediaItems.length}
                </div>
            </div>

            {/* Thumbnails */}
            {mediaItems.length > 1 && (
                <div className="grid grid-cols-5 gap-2">
                    {mediaItems.map((media, index) => (
                        <button
                            key={index}
                            onClick={() => {
                                setSelectedIndex(index);
                                setShowVideo(false);
                            }}
                            className={`aspect-square rounded-lg overflow-hidden border-2 transition-all duration-300 ${selectedIndex === index
                                    ? 'border-pink-500 shadow-lg scale-105'
                                    : 'border-pink-100 hover:border-pink-300'
                                }`}
                        >
                            {media.type === 'image' ? (
                                <img
                                    src={getImageUrl(media.url)}
                                    alt={`Thumbnail ${index + 1}`}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <div className="h-full w-full bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center">
                                    <Play className="h-6 w-6 text-white fill-white" />
                                </div>
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
