import { motion, AnimatePresence } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { useEffect } from "react";

export default function Modal({ selectedCard, setSelectedCard }) {

    return (

        <AnimatePresence>

            {selectedCard && (

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-50 px-4"
                    onClick={() => setSelectedCard(null)}
                >

                    {/* ENVELOPE */}
                    <motion.div
                        initial={{ scale: 0.7, opacity: 0, rotate: -2 }}
                        animate={{ scale: 1, opacity: 1, rotate: 0 }}
                        exit={{ scale: 0.7, opacity: 0 }}
                        transition={{ duration: 0.45 }}
                        className="bg-white/75 backdrop-blur-2xl border border-white/40 rounded-[40px] max-w-2xl w-full p-10 shadow-2xl relative overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >

                        {/* Glow */}
                        <div className="absolute top-[-60px] right-[-60px] w-[200px] h-[200px] bg-pink-200/40 blur-3xl rounded-full" />

                        {/* CLOSE */}
                        <button
                            onClick={() => setSelectedCard(null)}
                            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/60 hover:bg-[#D9A5B3] hover:text-white transition-all"
                        >
                            ✕
                        </button>

                        <div className="relative z-10">

                            {/* EMOJI */}
                            <div className="text-6xl mb-6">
                                {selectedCard.emoji}
                            </div>

                            {/* TITLE */}
                            <h3 className="text-3xl font-bold mb-8 leading-tight">
                                {selectedCard.title}
                            </h3>

                            {/* TYPEWRITER MESSAGE */}
                            <p className="text-[#5F5954] text-lg leading-9 whitespace-pre-line min-h-[120px]">

                                <Typewriter
                                    words={[selectedCard.message]}
                                    loop={1}
                                    cursor
                                    cursorStyle="|"
                                    typeSpeed={28}
                                    deleteSpeed={0}
                                    delaySpeed={1000}
                                />

                            </p>

                            {/* AUDIO SECTION */}
                            <div className="mt-10 relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#F8E7EC] to-[#EFE7FF] p-6 shadow-inner">

                                <div className="flex items-center gap-3 mb-5">

                                    <div className="w-12 h-12 rounded-full bg-white/70 flex items-center justify-center shadow-md text-xl">
                                        🎧
                                    </div>

                                    <div>

                                        <p className="text-sm text-[#8B6F65]">
                                            voice message
                                        </p>

                                        <h4 className="font-semibold text-[#4F4945]">
                                            {selectedCard.voiceTitle}
                                        </h4>

                                    </div>

                                </div>

                                <audio controls className="w-full">
                                    <source src={selectedCard.audio} type="audio/mpeg" />
                                </audio>

                                <p className="mt-4 text-sm text-[#8B6F65] italic">
                                    di play ya ayang 🤍
                                </p>

                            </div>

                        </div>

                    </motion.div>

                </motion.div>

            )}

        </AnimatePresence>

    );
}