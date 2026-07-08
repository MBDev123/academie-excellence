import { Link } from "react-router-dom";
import {
    Sparkles,
    BookOpen,
    GraduationCap,
    BriefcaseBusiness,
    ArrowRight,
} from "lucide-react";
import SectionTitle from "./SectionTitle";
import schoolData from "../data/schoolData";

const iconsByTitle = {
    Préparatoire: Sparkles,
    Primaire: BookOpen,
    Collège: GraduationCap,
    Lycée: BriefcaseBusiness,
};

export default function Levels() {
    return (
        <section className="py-20" style={{ backgroundColor: "var(--surface)" }}>
            <div className="mx-auto max-w-7xl px-6">
                <SectionTitle
                    eyebrow="Cursus"
                    title="Niveaux d’enseignement"
                    subtitle="Une offre pédagogique structurée selon l’âge et le niveau de chaque élève."
                />

                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                    {schoolData.levels.map((level, index) => {
                        const Icon = iconsByTitle[level.title] || GraduationCap;

                        return (
                            <article key={index} className="levels-card group">
                                <div className="levels-card-media relative h-52 overflow-hidden">
                                    <img
                                        src={level.image}
                                        alt={level.title}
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
                                            {level.subtitle}
                                        </p>
                                        <h3 className="mt-1 text-2xl font-bold text-white">
                                            {level.title}
                                        </h3>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <p className="levels-card-text min-h-[96px] leading-7">
                                        {level.description}
                                    </p>

                                    <div className="mt-6">
                                        <Link to={level.link} className="site-btn site-btn-primary">
                                            En savoir plus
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