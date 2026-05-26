import { motion } from "framer-motion";
import { useEffect } from "react";

import Navbar from "./components/Navbar";
import FloatingHearts from "./components/FloatingHearts";
import BackgroundBlobs from "./components/BackgroundBlobs";
import FloatingControls from "./components/FloatingControls";

import HeroSection from "./sections/HeroSection";
import OpenWhenSection from "./sections/OpenWhenSection";
import GallerySection from "./sections/GallerySection";
import FutureSection from "./sections/FutureSection";
import FooterSection from "./sections/FooterSection";

export default function App() {

    // 🎵 SET VOLUME BG MUSIC
    useEffect(() => {
        const audio = document.getElementById("bg-music");

        if (audio) {
            audio.volume = 0.15; // 💖 sweet spot cinematic
            audio.play().catch(() => {
                // browser kadang block autoplay, ini amanin biar gak error
            });
        }
    }, []);

    return (

        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
        >

            <div className="relative min-h-screen overflow-hidden">

                <BackgroundBlobs />

                <FloatingHearts />

                {/* 🎵 BACKGROUND MUSIC */}
                <audio id="bg-music" loop autoPlay>
                    <source
                        src="/audio/bg-music.mp3"
                        type="audio/mpeg"
                    />
                </audio>

                <FloatingControls />

                <Navbar />

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >

                    <HeroSection />
                    <OpenWhenSection />
                    <GallerySection />
                    <FutureSection />
                    <FooterSection />

                </motion.div>

            </div>

        </motion.div>

    );
}