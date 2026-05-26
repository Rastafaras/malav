import { motion } from "framer-motion";

export default function OpenWhenCard({
    card,
    setSelectedCard,
}) {
    return (

        <motion.div
            whileHover={{
                y: -10,
                scale: 1.02,
            }}
            transition={{
                duration: 0.3,
            }}
            onClick={() => setSelectedCard(card)}
            className="relative overflow-hidden rounded-[32px] bg-white/60 backdrop-blur-xl border border-white/40 p-8 shadow-xl cursor-pointer group h-full flex flex-col justify-between"
        >

            {/* Glow */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-pink-200/40 blur-3xl rounded-full" />

            <div className="relative z-10 flex flex-col h-full">

                {/* TOP CONTENT */}
                <div>

                    <div className="text-6xl mb-6 group-hover:scale-110 transition-all duration-300">
                        {card.emoji}
                    </div>

                    <h3 className="text-2xl font-semibold mb-5 min-h-[96px] leading-tight">
                        {card.title}
                    </h3>

                    <p className="text-[#5F5954] leading-8 min-h-[64px]">
                        {card.preview}
                    </p>

                </div>

                {/* BUTTON */}
                <button className="mt-10 px-5 py-3 rounded-full bg-[#F5D3DC] hover:bg-[#D9A5B3] hover:text-white transition-all duration-300 self-start">

                    Open

                </button>

            </div>

        </motion.div>

    );
}