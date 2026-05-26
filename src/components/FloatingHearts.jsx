import { motion } from "framer-motion";

export default function FloatingHearts() {

    const hearts = Array.from({ length: 25 });

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">

            {hearts.map((_, index) => {

                const size = Math.random() * 24 + 14;
                const left = Math.random() * 100;
                const duration = Math.random() * 12 + 8;
                const delay = Math.random() * 5;

                return (

                    <motion.div
                        key={index}
                        initial={{
                            y: "110vh",
                            opacity: 0,
                        }}
                        animate={{
                            y: "-20vh",
                            opacity: [0, 0.5, 0.5, 0],
                            x: [0, 20, -20, 0],
                        }}
                        transition={{
                            duration,
                            repeat: Infinity,
                            delay,
                            ease: "linear",
                        }}
                        style={{
                            left: `${left}%`,
                            fontSize: `${size}px`,
                        }}
                        className="absolute"
                    >
                        🤍
                    </motion.div>

                );
            })}

        </div>
    );
}