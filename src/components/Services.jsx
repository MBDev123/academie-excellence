import { Link } from "react-router-dom";
import {
    UtensilsCrossed,
    Clock3,
    Bus,
    HeartPulse,
    BookMarked,
    Brain,
    ArrowRight,
} from "lucide-react";
import SectionTitle from "./SectionTitle";
import schoolData from "../data/schoolData";

const iconsByTitle = {
    "Restauration scolaire": UtensilsCrossed,
    "Garde et permanence": Clock3,
    "Transport scolaire": Bus,
    Infirmerie: HeartPulse,
    "Coaching et soutien": BookMarked,
    "Accompagnement psychologique": Brain,
};

const sectionIdByTitle = {
    "Restauration scolaire": "restauration-scolaire",
    "Garde et permanence": "garde-permanence",
    "Transport scolaire": "transport-scolaire",
    Infirmerie: "infirmerie",
    "Coaching et soutien": "coaching-soutien",
    "Accompagnement psychologique": "accompagnement-psychologique",
};

export default function Services() {
    return (
        <section className="py-20" style={{ backgroundColor: "var(--bg-soft)" }}>
            <div className="mx-auto max-w-7xl px-6">
                <SectionTitle
                    eyebrow="Accompagnement"
                    title="Services proposés"
                    subtitle="Des services complémentaires pour répondre aux besoins des élèves et des parents."
                />

                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {schoolData.services.map((service, index) => {
                        const Icon = iconsByTitle[service.title] || BookMarked;
                        const sectionId = sectionIdByTitle[service.title];

                        return (
                            <article key={index} className="levels-card group">
                                <div className="relative h-56 overflow-hidden">
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        loading="lazy"
                                        width="700"
                                        height="500"
                                    />
                                    <div className="levels-card-overlay absolute inset-0" />

                                    <div className="levels-card-icon absolute left-4 top-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl">
                                        <Icon size={22} strokeWidth={2.2} />
                                    </div>

                                    <div className="absolute bottom-4 left-4 right-4">
                                        <p className="levels-card-subtitle text-sm font-medium">
                                            {service.subtitle}
                                        </p>
                                        <h3 className="mt-1 text-2xl font-bold text-white">
                                            {service.title}
                                        </h3>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <p className="levels-card-text min-h-[96px] leading-7">
                                        {service.description}
                                    </p>

                                    <div className="mt-6">
                                        <Link
                                            to={`/services#${sectionId}`}
                                            className="site-btn site-btn-primary"
                                        >
                                            Plus d'informations
                                            <ArrowRight size={16} />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}