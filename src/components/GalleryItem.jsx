import { motion } from "framer-motion";

export default function GalleryItem({ item }) {

    return (

        <motion.div
            whileHover={{
                y: -8,
                scale: 1.02,
            }}
            transition={{
                duration: 0.4,
            }}
            className="relative mb-6 overflow-hidden rounded-[32px] bg-white/40 backdrop-blur-xl border border-white/20 shadow-2xl group break-inside-avoid"
        >

            {/* Image */}
            <div className="overflow-hidden">

                <img
                    src={item.image}
                    alt=""
                    className="w-full object-cover group-hover:scale-110 transition-all duration-700"
                />

            </div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">

                <p className="text-white text-lg font-semibold mb-2">
                    {item.title}
                </p>

                <p className="text-white/70 text-sm">
                    {item.date}
                </p>

            </div>

        </motion.div>

    );
}