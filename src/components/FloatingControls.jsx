import { Music2, Lock } from "lucide-react";
import { useState } from "react";

export default function FloatingControls() {

    const [playing, setPlaying] = useState(false);

    const toggleMusic = () => {
        const audio = document.getElementById("bg-music");

        if (!audio) return;

        if (playing) {
            audio.pause();
        } else {
            audio.play();
        }

        setPlaying(!playing);
    };

    const openSecret = () => {
        alert("psst... secret page coming soon 😌🤍");
    };

    return (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3">

            {/* Music */}
            <button
                onClick={toggleMusic}
                className="group w-14 h-14 rounded-full bg-white/70 backdrop-blur-xl border border-white/40 shadow-xl flex items-center justify-center hover:scale-110 transition-all duration-300"
            >

                <Music2 className={`w-5 h-5 text-[#8B6F65] ${playing ? "animate-pulse" : ""}`} />

            </button>

            {/* Secret */}
            <button
                onClick={openSecret}
                className="group w-14 h-14 rounded-full bg-white/70 backdrop-blur-xl border border-white/40 shadow-xl flex items-center justify-center hover:scale-110 transition-all duration-300"
            >

                <Lock className="w-5 h-5 text-[#8B6F65]" />

            </button>

        </div>
    );
}