import GalleryItem from "../components/GalleryItem";
import galleryData from "../data/galleryData";

export default function GallerySection() {
    return (

        <section className="px-6 md:px-16 py-28 relative overflow-hidden">

            {/* Ambient Glow */}
            <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-pink-200/30 blur-3xl rounded-full" />

            <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-purple-200/20 blur-3xl rounded-full" />

            {/* Title */}
            <div className="text-center mb-16 relative z-10">

                <h2 className="text-4xl md:text-5xl font-bold mb-5 text-[#3D3A36]">
                    Tiny Moments I Keep 📷
                </h2>

                <p className="text-[#6B645F] max-w-xl mx-auto leading-8">
                    some memories i never want to lose
                </p>

            </div>

            {/* Gallery */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">

                {galleryData.map((item, index) => (

                    <GalleryItem
                        key={index}
                        item={item}
                    />

                ))}

            </div>

        </section>

    );
}