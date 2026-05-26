import { useState } from "react";

import OpenWhenCard from "../components/OpenWhenCard";
import Modal from "../components/Modal";

import openWhenData from "../data/openWhenData";

export default function OpenWhenSection() {

    const [selectedCard, setSelectedCard] = useState(null);

    return (
        <section
            id="openwhen"
            className="px-6 md:px-16 py-24"
        >

            <div className="text-center mb-16">
                <h2 className="text-4xl font-bold mb-5">
                    Open When Letters 💌
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                {openWhenData.map((card, index) => (
                    <OpenWhenCard
                        key={index}
                        card={card}
                        setSelectedCard={setSelectedCard}
                    />
                ))}

            </div>

            <Modal
                selectedCard={selectedCard}
                setSelectedCard={setSelectedCard}
            />

        </section>
    );
}