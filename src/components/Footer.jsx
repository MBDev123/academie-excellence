import schoolData from "../data/schoolData";

export default function Footer() {
    return (
        <footer className="site-footer py-8">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-center md:flex-row md:text-left">
                <p className="site-footer-text">
                    © 2026 {schoolData.name}. Tous droits réservés.
                </p>
                <p className="site-footer-muted">Création site web professionnel</p>
            </div>
        </footer>
    );
}