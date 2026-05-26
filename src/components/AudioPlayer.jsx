export default function AudioPlayer({
    src,
    title,
}) {
    return (
        <div className="bg-white/60 backdrop-blur-xl border border-white/40 rounded-[30px] p-6 shadow-xl">

            <h3 className="mb-5 text-lg font-semibold">
                🎧 {title}
            </h3>

            <audio controls className="w-full">
                <source src={src} type="audio/mpeg" />
            </audio>

        </div>
    );
}