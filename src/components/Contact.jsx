import { useState } from "react";
import schoolData from "../data/schoolData";
import SectionTitle from "./SectionTitle";

export default function Contact() {
    const [formData, setFormData] = useState({
        parent_name: "",
        email: "",
        phone: "",
        student_name: "",
        level: "Préparatoire",
        message: "",
    });

    const [status, setStatus] = useState({
        loading: false,
        success: false,
        error: "",
    });

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setStatus({
            loading: true,
            success: false,
            error: "",
        });

        try {
            const response = await fetch("/api/send-preinscription", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const rawText = await response.text();
            let result = {};

            try {
                result = rawText ? JSON.parse(rawText) : {};
            } catch (parseError) {
                throw new Error("La réponse du serveur n'est pas un JSON valide.");
            }

            if (!response.ok) {
                throw new Error(result.message || "Une erreur est survenue.");
            }

            setStatus({
                loading: false,
                success: true,
                error: "",
            });

            setFormData({
                parent_name: "",
                email: "",
                phone: "",
                student_name: "",
                level: "Préparatoire",
                message: "",
            });
        } catch (error) {
            setStatus({
                loading: false,
                success: false,
                error: error.message || "Erreur lors de l'envoi.",
            });
        }
    };

    return (
        <section id="contact" className="bg-slate-50 py-20">
            <div className="mx-auto max-w-7xl px-6">
                <SectionTitle
                    title="Contact et pré-inscription"
                    subtitle="Prenez contact avec l’établissement pour obtenir des informations ou lancer une demande d’admission."
                />

                <div className="grid gap-10 lg:grid-cols-2">
                    <div className="rounded-3xl bg-white p-8 shadow-sm">
                        <h3 className="text-2xl font-bold text-slate-900">Coordonnées</h3>

                        <div className="mt-6 space-y-4 text-slate-700">
                            <p><strong>École :</strong> {schoolData.name}</p>
                            <p><strong>Téléphone :</strong> {schoolData.phone}</p>
                            <p><strong>Email :</strong> {schoolData.email}</p>
                            <p><strong>Adresse :</strong> {schoolData.address}</p>
                            <p><strong>Horaires :</strong> {schoolData.schedule}</p>
                        </div>

                        <div className="mt-6 flex flex-wrap gap-4">
                            <a
                                href={`https://wa.me/${schoolData.whatsapp}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-full bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700"
                            >
                                WhatsApp direct
                            </a>

                            <a
                                href={`tel:${schoolData.phone}`}
                                className="rounded-full border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:border-sky-700 hover:text-sky-700"
                            >
                                Appeler
                            </a>
                        </div>

                        <div className="mt-8 overflow-hidden rounded-3xl">
                            <iframe
                                src={schoolData.mapsEmbed}
                                width="100%"
                                height="320"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Localisation école"
                            ></iframe>
                        </div>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="rounded-3xl bg-white p-8 shadow-sm"
                    >
                        <h3 className="text-2xl font-bold text-slate-900">
                            Formulaire de demande
                        </h3>

                        <div className="mt-6 grid gap-5">
                            <div>
                                <label className="mb-2 block font-medium text-slate-700">
                                    Nom du parent
                                </label>
                                <input
                                    type="text"
                                    name="parent_name"
                                    value={formData.parent_name}
                                    onChange={handleChange}
                                    required
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-sky-700"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block font-medium text-slate-700">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-sky-700"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block font-medium text-slate-700">
                                    Téléphone
                                </label>
                                <input
                                    type="text"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-sky-700"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block font-medium text-slate-700">
                                    Nom de l’enfant
                                </label>
                                <input
                                    type="text"
                                    name="student_name"
                                    value={formData.student_name}
                                    onChange={handleChange}
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-sky-700"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block font-medium text-slate-700">
                                    Niveau demandé
                                </label>
                                <select
                                    name="level"
                                    value={formData.level}
                                    onChange={handleChange}
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-sky-700"
                                >
                                    <option>Préparatoire</option>
                                    <option>Primaire</option>
                                    <option>Collège</option>
                                    <option>Lycée</option>
                                </select>
                            </div>

                            <div>
                                <label className="mb-2 block font-medium text-slate-700">
                                    Message
                                </label>
                                <textarea
                                    name="message"
                                    rows="5"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-sky-700"
                                ></textarea>
                            </div>

                            {status.success && (
                                <p className="rounded-xl bg-green-100 px-4 py-3 text-sm font-medium text-green-700">
                                    Votre demande a bien été envoyée.
                                </p>
                            )}

                            {status.error && (
                                <p className="rounded-xl bg-red-100 px-4 py-3 text-sm font-medium text-red-700">
                                    {status.error}
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={status.loading}
                                className="rounded-full bg-sky-700 px-6 py-3 font-semibold text-white hover:bg-sky-800 disabled:cursor-not-allowed disabled:opacity-70"
                            >
                                {status.loading ? "Envoi en cours..." : "Envoyer la demande"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}