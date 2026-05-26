export default function FooterSection() {
    return (
        <footer className="relative px-6 md:px-16 py-32 text-center overflow-hidden">

            <div className="absolute inset-0 bg-gradient-to-t from-pink-100/50 to-transparent" />

            <div className="relative z-10 max-w-3xl mx-auto">

                <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-10">

                    Walaupun kita belum bisa selalu ada di tempat yang sama,
                    semoga website kecil ini bisa bikin kamu ngerasa ditemenin

                </h2>

                <p className="text-[#8B6F65] text-lg leading-8">

                    made with love, effort,
                    rasa kangen,
                    dan banyak malam begadang 😌

                </p>

                <p className="mt-12 text-sm opacity-40 hover:opacity-100 transition-all cursor-default">
                    psst... i still choose you, everyday 💘
                </p>

            </div>

        </footer>
    );
}