import { NavLink } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import schoolData from "../data/schoolData";

const dropdownItems = [
    { label: "Maternelle", to: "/niveaux/maternelle" },
    { label: "Primaire", to: "/niveaux/primaire" },
    { label: "Collège", to: "/niveaux/college" },
    { label: "Lycée", to: "/niveaux/lycee" },
];

const getNavLinkStyle = ({ isActive }) => ({
    color: isActive ? "var(--primary)" : "var(--text)",
    fontWeight: isActive ? 700 : 500,
});

const getDropdownItemStyle = ({ isActive }) => ({
    backgroundColor: isActive ? "var(--badge-bg)" : "transparent",
    color: isActive ? "var(--primary)" : "var(--text)",
    fontWeight: isActive ? 700 : 500,
});

export default function Navbar() {
    return (
        <header
            className="sticky top-0 z-50 border-b backdrop-blur"
            style={{
                backgroundColor: "color-mix(in srgb, var(--surface) 92%, transparent)",
                borderColor: "var(--border)",
                boxShadow: "0 8px 24px rgba(15, 23, 42, 0.06)",
            }}
        >
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
                <NavLink
                    to="/"
                    className="text-2xl font-extrabold tracking-tight transition"
                    style={{ color: "var(--primary)" }}
                >
                    {schoolData.name}
                </NavLink>

                <nav className="hidden items-center gap-6 md:flex">
                    <div className="group relative">
                        <button
                            type="button"
                            className="flex items-center gap-2 text-base font-medium transition"
                            style={{ color: "var(--text)" }}
                        >
                            Cursus pédagogique
                            <ChevronDown
                                size={18}
                                className="transition group-hover:rotate-180 group-focus-within:rotate-180"
                            />
                        </button>
                        <div
                            className="invisible absolute left-0 top-full z-50 mt-3 w-56 rounded-3xl p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
                            style={{
                                backgroundColor: "var(--surface)",
                                border: "1px solid var(--border)",
                                boxShadow: "var(--card-shadow)",
                            }}
                        >
                            {dropdownItems.map((item) => (
                                <NavLink
                                    key={item.to}
                                    to={item.to}
                                    className="block rounded-2xl px-4 py-3 text-sm transition"
                                    style={({ isActive }) => getDropdownItemStyle({ isActive })}
                                    onMouseEnter={(e) => {
                                        if (!e.currentTarget.dataset.active) {
                                            e.currentTarget.style.backgroundColor = "var(--bg-soft)";
                                            e.currentTarget.style.color = "var(--primary)";
                                        }
                                    }}
                                    onMouseLeave={(e) => {
                                        if (!e.currentTarget.dataset.active) {
                                            e.currentTarget.style.backgroundColor = "transparent";
                                            e.currentTarget.style.color = "var(--text)";
                                        }
                                    }}
                                >
                                    {({ isActive }) => (
                                        <span data-active={isActive ? "true" : ""}>{item.label}</span>
                                    )}
                                </NavLink>
                            ))}
                        </div>
                    </div>

                    <NavLink to="/programmes" className="text-base transition" style={getNavLinkStyle}>
                        Vie scolaire
                    </NavLink>

                    <NavLink to="/services" className="text-base transition" style={getNavLinkStyle}>
                        Services
                    </NavLink>

                    <NavLink to="/pre-inscription" className="text-base transition" style={getNavLinkStyle}>
                        Pré-inscription
                    </NavLink>

                    <NavLink to="/galerie" className="text-base transition" style={getNavLinkStyle}>
                        Galerie
                    </NavLink>

                    <NavLink to="/actualites" className="text-base transition" style={getNavLinkStyle}>
                        Événements
                    </NavLink>

                    <NavLink
                        to="/contact"
                        className="rounded-full px-5 py-2.5 text-base font-semibold text-white transition"
                        style={({ isActive }) => ({
                            backgroundColor: isActive ? "var(--primary-hover)" : "var(--primary)",
                            color: "#ffffff",
                            boxShadow: "0 8px 20px color-mix(in srgb, var(--primary) 28%, transparent)",
                        })}
                    >
                        Contact
                    </NavLink>
                </nav>
            </div>
        </header>
    );
}