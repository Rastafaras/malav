import { motion } from "framer-motion";

export default function HeroSection() {
    return (

        <section
            className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 bg-cover bg-center"
            style={{
                backgroundImage: "url('/backgrounds/hero-bg.jpg')",
            }}
        >

            {/* Soft Overlay */}
            <div className="absolute inset-0 bg-black/25" />

            {/* Ambient Blur */}
            <div className="absolute inset-0">

                <div className="absolute top-[-120px] left-[-120px] w-[350px] h-[350px] bg-pink-300/30 blur-3xl rounded-full" />

                <div className="absolute bottom-[-150px] right-[-100px] w-[400px] h-[400px] bg-purple-300/20 blur-3xl rounded-full" />

            </div>

            {/* Content */}
            <motion.div
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="relative z-10 text-center max-w-4xl"
            >

                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-md text-white/80 text-sm mb-8">

                    Happy 7th Monthsarry

                </div>

                {/* Title */}
                <h1 className="text-5xl md:text-8xl font-bold leading-tight mb-8 text-white">

                    Halo Ayang :)
                    <br />

                    <span className="bg-gradient-to-r from-pink-200 to-purple-200 bg-clip-text text-transparent">
                        Welcome Home
                    </span>

                </h1>

                {/* Subtitle */}
                <p className="text-white/80 leading-9 text-lg md:text-xl max-w-2xl mx-auto mb-12">

                    Selamat datang di tempat kecil yang aku buat khusus buat kamu.
                    Tempat buat kamu pulang sebentar kalau dunia lagi capek-capeknya 🤍

                </p>

                {/* Button */}
                <div className="flex justify-center">

                    <a
                        href="#openwhen"
                        className="px-8 py-4 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white shadow-xl hover:scale-105 transition-all duration-300"
                    >
                        Open Slowly
                    </a>

                </div>

            </motion.div>

            {/* Scroll */}
            <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{
                    repeat: Infinity,
                    duration: 2,
                }}
                className="absolute bottom-5 text-white/60 text-2xl"
            >
                ↓
            </motion.div>

        </section>

    );
}