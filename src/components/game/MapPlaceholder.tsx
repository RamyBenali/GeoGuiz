'use client';

import { motion } from 'framer-motion';
import NeonPanel from '@/components/ui/NeonPanel';

interface MapPlaceholderProps {
    onSelectLocation?: (lat: number, lng: number) => void;
    selectedLocation?: { lat: number; lng: number } | null;
}

export default function MapPlaceholder({
    onSelectLocation,
    selectedLocation,
}: MapPlaceholderProps) {
    const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!onSelectLocation) return;

        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Map pixel coords to rough lat/lng (-90 to 90, -180 to 180)
        const lng = (x / rect.width) * 360 - 180;
        const lat = 90 - (y / rect.height) * 180;

        onSelectLocation(lat, lng);
    };

    return (
        <NeonPanel color="green" className="p-0 overflow-hidden">
            <div
                className="relative w-full h-[400px] bg-arcade-bg cursor-crosshair"
                onClick={handleClick}
            >
                {/* Grid lines */}
                <svg
                    className="absolute inset-0 w-full h-full opacity-20"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <defs>
                        <pattern
                            id="mapGrid"
                            width="40"
                            height="40"
                            patternUnits="userSpaceOnUse"
                        >
                            <path
                                d="M 40 0 L 0 0 0 40"
                                fill="none"
                                stroke="rgba(0,212,255,0.3)"
                                strokeWidth="1"
                            />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#mapGrid)" />

                    {/* Equator line */}
                    <line x1="0" y1="50%" x2="100%" y2="50%" stroke="rgba(0,212,255,0.4)" strokeWidth="1" strokeDasharray="4,4" />

                    {/* Prime meridian */}
                    <line x1="50%" y1="0" x2="50%" y2="100%" stroke="rgba(0,212,255,0.4)" strokeWidth="1" strokeDasharray="4,4" />
                </svg>

                {/* Continents placeholder text */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                        <div className="text-6xl mb-3">🗺️</div>
                        <p className="font-display text-neon-green/60 text-sm uppercase tracking-wider">
                            Interactive Map
                        </p>
                        <p className="text-white/30 text-xs mt-1">
                            Click to place your pin
                        </p>
                    </div>
                </div>

                {/* Selected location marker */}
                {selectedLocation && (
                    <motion.div
                        className="absolute"
                        style={{
                            left: `${((selectedLocation.lng + 180) / 360) * 100}%`,
                            top: `${((90 - selectedLocation.lat) / 180) * 100}%`,
                            transform: 'translate(-50%, -100%)',
                        }}
                        initial={{ scale: 0, y: 20 }}
                        animate={{ scale: 1, y: 0 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                    >
                        <div className="text-3xl filter drop-shadow-lg">📍</div>
                        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-mono text-neon-green/80">
                            {selectedLocation.lat.toFixed(1)}°, {selectedLocation.lng.toFixed(1)}°
                        </div>
                    </motion.div>
                )}

                {/* "Coming soon" MapLibre integration note */}
                <div className="absolute bottom-2 right-2 text-[10px] text-white/20 font-mono">
                    MapLibre GL integration ready
                </div>
            </div>
        </NeonPanel>
    );
}
