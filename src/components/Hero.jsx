import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import schoolData from "../data/schoolData";

function CardIcon({ type }) {
    const iconStyle = { color: "var(--primary)" };

    if (type === "graduation") {
        return (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-6 w-6"
                style={iconStyle}
                aria-hidden="true"
            >
                <path d="M2 8l10-5 10 5-10 5-10-5Z" />
                <path d="M6 10.5v4.5c0 1.5 3 3 6 3s6-1.5 6-3v-4.5" />
                <path d="M22 9v6" />
            </svg>
        );
    }

    if (type === "shield") {
        return (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-6 w-6"
                style={iconStyle}
                aria-hidden="true"
            >
                <path d="M12 3l7 3v6c0 5-3.5 7.5-7 9-3.5-1.5-7-4-7-9V6l7-3Z" />
            </svg>
        );
    }

    if (type === "globe") {
        return (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-6 w-6"
                style={iconStyle}
                aria-hidden="true"
            >
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18" />
                <path d="M12 3a15 15 0 0 1 0 18" />
                <path d="M12 3a15 15 0 0 0 0 18" />
            </svg>
        );
    }

    return null;
}

function CircularGauge({ value, label, tone = "primary" }) {
    const radius = 52;
    const stroke = 10;
    const normalizedRadius = radius - stroke / 2;
    const circumference = normalizedRadius * 2 * Math.PI;
    const strokeDashoffset = circumference - (value / 100) * circumference;

    const toneMap = {
        primary: "var(--primary)",
        secondary: "var(--accent)",
        success: "var(--secondary)",
    };

    return (
        <div className="site-card site-card-hover flex flex-col items-center p-6">
            <div className="relative flex h-32 w-32 items-center justify-center">
                <svg height={radius * 2} width={radius * 2} className="-rotate-90">
                    <circle
                        stroke="var(--border)"
                        fill="transparent"
                        strokeWidth={stroke}
                        r={normalizedRadius}
                        cx={radius}
                        cy={radius}
                    />
                    <circle
                        stroke={toneMap[tone]}
                        fill="transparent"
                        strokeWidth={stroke}
                        strokeLinecap="round"
                        strokeDasharray={`${circumference} ${circumference}`}
                        style={{ strokeDashoffset }}
                        r={normalizedRadius}
                        cx={radius}
                        cy={radius}
                    />
                </svg>

                <div className="absolute text-center">
                    <p
                        className="text-2xl font-extrabold"
                        style={{ color: "var(--heading)" }}
                    >
                        {value}%
                    </p>
                    <p
                        className="text-xs font-semibold uppercase tracking-[0.18em]"
                        style={{ color: "var(--text-soft)" }}
                    >
                        Réussite
                    </p>
                </div>
            </div>

            <h3
                className="mt-4 text-center text-lg font-bold"
                style={{ color: "var(--heading)" }}
            >
                {label}
            </h3>
        </div>
    );
}

export default function Hero() {
    const slides = schoolData.heroSlides || [];
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        if (!slides.length) return;

        const intervalId = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);

        return () => clearInterval(intervalId);
    }, [slides.length]);

    const activeSlide = slides[currentSlide] || {
        image: schoolData.heroImage,
        title: schoolData.tagline,
        subtitle: schoolData.description,
    };

    return (
        <section style={{ backgroundColor: "var(--bg)" }}>
            <div className="hero-shell">
                <div className="relative min-h-[78vh] overflow-hidden">
                    <div
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000"
                        style={{
                            backgroundImage: `url(${activeSlide.image})`,
                        }}
                    />

                    <div className="hero-overlay absolute inset-0" />

                    <div className="relative mx-auto flex min-h-[78vh] max-w-7xl items-center px-6 py-20">
                        <div className="max-w-4xl">
                            <span className="hero-badge inline-block rounded-full px-4 py-2 text-sm font-semibold">
                                École privée • Pré-inscriptions ouvertes
                            </span>

                            <h1 className="hero-title mt-6 text-4xl font-extrabold leading-tight md:text-6xl">
                                {activeSlide.title}
                            </h1>

                            <h3 className="hero-subtitle mt-6 max-w-3xl text-lg font-medium leading-8 md:text-2xl">
                                {activeSlide.subtitle}
                            </h3>

                            <div className="mt-8 flex flex-wrap gap-4">
                                <Link to="/pre-inscription" className="site-btn site-btn-primary">
                                    Pré-inscription
                                </Link>

                                <Link to="/niveaux" className="hero-btn-outline rounded-full px-6 py-3 font-semibold transition">
                                    Découvrir les niveaux
                                </Link>
                            </div>

                            <div className="mt-8 flex gap-2">
                                {slides.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentSlide(index)}
                                        className="h-3 w-3 rounded-full transition"
                                        style={{
                                            backgroundColor:
                                                index === currentSlide
                                                    ? "rgba(255,255,255,0.95)"
                                                    : "rgba(255,255,255,0.35)",
                                        }}
                                        aria-label={`Afficher le slide ${index + 1}`}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="relative z-10 mx-auto -mt-14 max-w-7xl px-6">
                <div className="grid gap-6 md:grid-cols-3">
                    {schoolData.heroValues.map((item, index) => (
                        <div key={index} className="site-card site-card-hover p-6">
                            <div className="flex items-center gap-3">
                                <div className="site-icon-box rounded-2xl">
                                    <CardIcon type={item.icon} />
                                </div>
                                <h3 className="text-xl font-bold" style={{ color: "var(--heading)" }}>
                                    {item.title}
                                </h3>
                            </div>

                            <p className="mt-4 leading-7" style={{ color: "var(--text-soft)" }}>
                                {item.text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-6 py-16">
                <div className="mb-10 text-center">
                    <h2 className="text-3xl font-bold" style={{ color: "var(--heading)" }}>
                        Taux de réussite aux examens
                    </h2>
                    <p className="mt-3" style={{ color: "var(--text-soft)" }}>
                        Des indicateurs de performance qui valorisent l’accompagnement pédagogique de l’établissement.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    <div
                        className="overflow-hidden rounded-[2rem] md:col-span-2"
                        style={{ boxShadow: "var(--card-shadow)" }}
                    >
                        <img
                            src="/pexels-cesar-borges-715717-37296595.jpg"
                            alt="Élèves de l’établissement"
                            className="h-64 w-full object-cover md:h-72"
                            loading="lazy"
                        />
                    </div>

                    <div
                        className="overflow-hidden rounded-[2rem]"
                        style={{ boxShadow: "var(--card-shadow)" }}
                    >
                        <img
                            src="/image-2.png"
                            alt="Cérémonie de remise ou réussite scolaire"
                            className="h-64 w-full object-cover md:h-72"
                            loading="lazy"
                        />
                    </div>

                    <CircularGauge
                        value={schoolData.successRates.bacMath}
                        label="BAC Math"
                        tone="primary"
                    />
                    <CircularGauge
                        value={schoolData.successRates.bacScience}
                        label="BAC Science Expérimentale"
                        tone="secondary"
                    />
                    <CircularGauge
                        value={schoolData.successRates.bem}
                        label="Brevet"
                        tone="success"
                    />
                </div>
            </div>
        </section>
    );
}