import { useMemo, useState } from "react";
import { Image as ImageIcon } from "lucide-react";

const filters = ["Tous", "Excursions", "Fêtes", "L’école", "Les classes"];

const galleryItems = [
    {
        title: "Sortie pédagogique",
        category: "Excursions",
        image: "/mat1.png",
    },
    {
        title: "Atelier découverte",
        category: "Excursions",
        image: "/image-2.png",
    },
    {
        title: "Activité extérieure",
        category: "Excursions",
        image: "/prim1.png",
    },
    {
        title: "Visite éducative",
        category: "Excursions",
        image: "/mat1.png",
    },
    {
        title: "Fête de l’école",
        category: "Fêtes",
        image: "/prim1.png",
    },
    {
        title: "Journée spéciale",
        category: "Fêtes",
        image: "/image-2.png",
    },
    {
        title: "Vie scolaire",
        category: "L’école",
        image: "/image-2.png",
    },
    {
        title: "Nos espaces",
        category: "L’école",
        image: "/prim1.png",
    },
    {
        title: "Activités de classe",
        category: "Les classes",
        image: "/mat1.png",
    },
    {
        title: "Travaux des élèves",
        category: "Les classes",
        image: "/prim1.png",
    },
    {
        title: "Moments de partage",
        category: "Fêtes",
        image: "/mat1.png",
    },
    {
        title: "Sortie de groupe",
        category: "Excursions",
        image: "/image-2.png",
    },
];

export default function GalleryPage() {
    const [activeFilter, setActiveFilter] = useState("Tous");

    const filteredItems = useMemo(() => {
        if (activeFilter === "Tous") return galleryItems;
        return galleryItems.filter((item) => item.category === activeFilter);
    }, [activeFilter]);

    return (
        <main className="min-h-screen" style={{ backgroundColor: "var(--bg)" }}>
            <section className="gallery-hero relative overflow-hidden px-6 py-16">
                <div className="gallery-hero-glow absolute inset-0" />

                <div className="relative mx-auto max-w-[1500px]">
                    <div className="max-w-3xl">
                        <span className="themed-chip themed-chip-primary inline-flex items-center gap-2">
                            <ImageIcon size={16} />
                            Galerie & médiathèque
                        </span>

                        <h1
                            className="mt-5 text-4xl font-bold tracking-tight md:text-6xl"
                            style={{ color: "var(--heading)" }}
                        >
                            Découvrez la vie de notre établissement
                        </h1>

                        <p
                            className="mt-5 text-lg leading-8 md:text-xl"
                            style={{ color: "var(--text-soft)" }}
                        >
                            Explorez les moments forts de l’année scolaire à travers les sorties,
                            les fêtes, les espaces de l’école et les activités réalisées dans les classes.
                        </p>
                    </div>
                </div>
            </section>

            <section className="gallery-grid-section px-6 py-14">
                <div className="mx-auto max-w-[1500px]">
                    <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
                        {filters.map((filter) => {
                            const isActive = activeFilter === filter;

                            return (
                                <button
                                    key={filter}
                                    type="button"
                                    onClick={() => setActiveFilter(filter)}
                                    className={`gallery-filter-btn ${isActive ? "is-active" : ""}`}
                                >
                                    {filter}
                                </button>
                            );
                        })}
                    </div>

                    <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                        {filteredItems.map((item, index) => (
                            <article
                                key={`${item.title}-${index}`}
                                className="gallery-card group overflow-hidden"
                            >
                                <div className="gallery-card-frame overflow-hidden">
                                    <div className="relative">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="h-[340px] w-full object-cover transition duration-500 group-hover:scale-105"
                                            loading="lazy"
                                            width="900"
                                            height="900"
                                        />

                                        <div className="levels-card-overlay absolute inset-0" />

                                        <div className="gallery-card-badge absolute left-4 top-4">
                                            {item.category}
                                        </div>
                                    </div>
                                </div>

                                <div className="px-2 pb-2 pt-4">
                                    <h3 className="text-lg font-bold" style={{ color: "var(--heading)" }}>
                                        {item.title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-6" style={{ color: "var(--text-soft)" }}>
                                        Une belle immersion dans la vie de l’établissement à travers
                                        des activités, des découvertes et des moments de partage.
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}