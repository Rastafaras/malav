import futurePlans from "../data/futurePlans";

export default function FutureSection() {
    return (
        <section className="px-6 md:px-16 py-24">

            <div className="bg-gradient-to-br from-rose-300/70 to-orange-200/50 rounded-[40px] p-10 text-white">

                <h2 className="text-4xl font-bold text-center mb-10">
                    Things I Want To Do With You Someday 🌼
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    {futurePlans.map((plan, index) => (
                        <div
                            key={index}
                            className="bg-white/10 rounded-2xl p-5"
                        >
                            💫 {plan}
                        </div>
                    ))}

                </div>

            </div>

        </section>
    );
}