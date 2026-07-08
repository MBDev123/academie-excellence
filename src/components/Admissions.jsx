import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
    FileText,
    CheckCircle2,
    Upload,
    User,
    Users,
    Paperclip,
    Send,
    AlertCircle,
    LoaderCircle,
} from "lucide-react";

const steps = [
    "Remplir le formulaire de pré-inscription en ligne et préparer les documents demandés.",
    "Acquitter les frais du test d’admission et récupérer la convocation auprès du bureau des admissions.",
    "Rencontrer la direction pédagogique et passer le test d’admission. Une analyse du dossier de l’enfant sera ensuite effectuée.",
    "Compléter la documentation requise et acquitter les frais obligatoires afin d’officialiser l’inscription de l’enfant.",
];

const documents = [
    "Bulletins scolaires de l’année antérieure (pour le primaire).",
    "Extrait de l’acte de naissance.",
    "Photo d’identité récente.",
];

export default function Admissions() {
    const formRef = useRef(null);

    const [healthIssue, setHealthIssue] = useState("non");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitState, setSubmitState] = useState({
        type: "",
        message: "",
    });

    const handleSubmit = async (event) => {
        event.preventDefault();

        setIsSubmitting(true);
        setSubmitState({ type: "", message: "" });

        try {
            await emailjs.sendForm(
                "service_cygujn5",
                "template_dlf2how",
                formRef.current,
                "bReaf7xpX9xGZTsdY"
            );

            setSubmitState({
                type: "success",
                message:
                    "Votre demande de pré-inscription a bien été envoyée. L’établissement vous recontactera dans les meilleurs délais.",
            });

            formRef.current.reset();
            setHealthIssue("non");
        } catch (error) {
            setSubmitState({
                type: "error",
                message:
                    "Une erreur est survenue lors de l’envoi du formulaire. Veuillez réessayer ou contacter l’établissement directement.",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="admissions" className="themed-panel themed-panel-primary py-20">
            <div className="mx-auto max-w-7xl px-6">
                <div className="max-w-3xl">
                    <span className="themed-chip themed-chip-primary">Pré-inscription</span>

                    <h2
                        className="mt-5 text-4xl font-bold tracking-tight md:text-5xl"
                        style={{ color: "var(--heading)" }}
                    >
                        Inscriptions ouvertes pour l’année scolaire 2026-2027
                    </h2>

                    <p className="mt-5 text-lg leading-8" style={{ color: "var(--text-soft)" }}>
                        Remplissez le formulaire de pré-inscription ci-dessous afin d’initier
                        l’étude du dossier de votre enfant. L’inscription n’est effective
                        qu’après validation du dossier et règlement des frais obligatoires.
                    </p>
                </div>

                <div className="mt-12 mx-auto max-w-5xl space-y-8">
                    <div className="form-section-card">
                        <div className="flex items-center gap-3">
                            <span className="themed-icon-box tone-primary inline-flex h-12 w-12 items-center justify-center rounded-2xl">
                                <FileText size={22} />
                            </span>
                            <h3 className="text-2xl font-bold" style={{ color: "var(--heading)" }}>
                                Étapes de pré-inscription
                            </h3>
                        </div>

                        <ol className="mt-8 space-y-5">
                            {steps.map((step, index) => (
                                <li key={index} className="flex items-start gap-4">
                                    <span className="step-badge">{index + 1}</span>
                                    <p className="leading-7" style={{ color: "var(--text)" }}>
                                        {step}
                                    </p>
                                </li>
                            ))}
                        </ol>

                        <p className="form-note form-note-warm mt-6">
                            * L’inscription n’est effective qu’une fois l’ensemble de la
                            documentation fournie et les frais acquittés.
                        </p>
                    </div>

                    <div className="form-section-card">
                        <div className="flex items-center gap-3">
                            <span className="themed-icon-box tone-success inline-flex h-12 w-12 items-center justify-center rounded-2xl">
                                <Paperclip size={22} />
                            </span>
                            <h3 className="text-2xl font-bold" style={{ color: "var(--heading)" }}>
                                Documents à prévoir
                            </h3>
                        </div>

                        <div className="mt-8 grid gap-4">
                            {documents.map((doc, index) => (
                                <div key={index} className="form-info-card">
                                    <span className="themed-check-icon tone-success inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full">
                                        <CheckCircle2 size={18} />
                                    </span>
                                    <p style={{ color: "var(--text)" }}>{doc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="form-shell md:p-10">
                        <form
                            ref={formRef}
                            onSubmit={handleSubmit}
                            className="space-y-10 p-8 md:p-0"
                            encType="multipart/form-data"
                        >
                            <input type="hidden" name="form_name" value="Pré-inscription" />
                            <input type="hidden" name="to_name" value="Direction" />

                            <fieldset className="form-section">
                                <legend className="form-legend">
                                    <span className="themed-icon-box tone-accent-soft inline-flex h-12 w-12 items-center justify-center rounded-2xl">
                                        <User size={22} />
                                    </span>
                                    <div>
                                        <p className="form-kicker">1. Informations sur l’élève</p>
                                        <h3 className="text-2xl font-bold" style={{ color: "var(--heading)" }}>
                                            Élève
                                        </h3>
                                    </div>
                                </legend>

                                <div className="mt-8 grid gap-5 md:grid-cols-2">
                                    <div className="form-field">
                                        <label htmlFor="student_first_name">Prénom *</label>
                                        <input
                                            id="student_first_name"
                                            type="text"
                                            name="student_first_name"
                                            className="form-input"
                                            placeholder="Prénom"
                                            required
                                        />
                                    </div>

                                    <div className="form-field">
                                        <label htmlFor="student_last_name">Nom *</label>
                                        <input
                                            id="student_last_name"
                                            type="text"
                                            name="student_last_name"
                                            className="form-input"
                                            placeholder="Nom"
                                            required
                                        />
                                    </div>

                                    <div className="form-field">
                                        <label htmlFor="birth_date">Date de naissance *</label>
                                        <input
                                            id="birth_date"
                                            type="date"
                                            name="birth_date"
                                            className="form-input"
                                            required
                                        />
                                    </div>

                                    <div className="form-field">
                                        <label htmlFor="birth_place">Lieu de naissance *</label>
                                        <input
                                            id="birth_place"
                                            type="text"
                                            name="birth_place"
                                            className="form-input"
                                            placeholder="Lieu de naissance"
                                            required
                                        />
                                    </div>

                                    <div className="form-field">
                                        <label htmlFor="nationality">Nationalité *</label>
                                        <input
                                            id="nationality"
                                            type="text"
                                            name="nationality"
                                            className="form-input"
                                            placeholder="Nationalité"
                                            required
                                        />
                                    </div>

                                    <div className="form-field">
                                        <label htmlFor="current_class">Classe actuelle *</label>
                                        <input
                                            id="current_class"
                                            type="text"
                                            name="current_class"
                                            className="form-input"
                                            placeholder="Classe actuelle"
                                            required
                                        />
                                    </div>

                                    <div className="form-field md:col-span-2">
                                        <label htmlFor="current_school">Établissement actuel</label>
                                        <input
                                            id="current_school"
                                            type="text"
                                            name="current_school"
                                            className="form-input"
                                            placeholder="Nom de l’établissement actuel"
                                        />
                                    </div>

                                    <div className="form-field md:col-span-2">
                                        <label>Classe souhaitée pour la rentrée *</label>
                                        <div className="grid gap-4 md:grid-cols-3">
                                            <select
                                                name="first_choice"
                                                className="form-input"
                                                required
                                                defaultValue=""
                                            >
                                                <option value="" disabled>
                                                    Premier choix
                                                </option>
                                                <option>Préparatoire</option>
                                                <option>Primaire</option>
                                                <option>Collège</option>
                                                <option>Lycée</option>
                                            </select>

                                            <select
                                                name="second_choice"
                                                className="form-input"
                                                defaultValue=""
                                            >
                                                <option value="" disabled>
                                                    Deuxième choix
                                                </option>
                                                <option>Préparatoire</option>
                                                <option>Primaire</option>
                                                <option>Collège</option>
                                                <option>Lycée</option>
                                            </select>

                                            <select
                                                name="third_choice"
                                                className="form-input"
                                                defaultValue=""
                                            >
                                                <option value="" disabled>
                                                    Troisième choix
                                                </option>
                                                <option>Préparatoire</option>
                                                <option>Primaire</option>
                                                <option>Collège</option>
                                                <option>Lycée</option>
                                            </select>
                                        </div>
                                    </div>

                                    <fieldset className="form-field md:col-span-2">
                                        <legend>
                                            Votre enfant présente-t-il un problème de santé / handicap ? *
                                        </legend>

                                        <div className="mt-3 flex flex-wrap gap-3">
                                            <label
                                                className={`form-radio-card flex items-center gap-2 ${healthIssue === "oui" ? "is-active" : ""
                                                    }`}
                                            >
                                                <input
                                                    type="radio"
                                                    name="health_issue"
                                                    value="Oui"
                                                    checked={healthIssue === "oui"}
                                                    onChange={() => setHealthIssue("oui")}
                                                />
                                                Oui
                                            </label>

                                            <label
                                                className={`form-radio-card flex items-center gap-2 ${healthIssue === "non" ? "is-active" : ""
                                                    }`}
                                            >
                                                <input
                                                    type="radio"
                                                    name="health_issue"
                                                    value="Non"
                                                    checked={healthIssue === "non"}
                                                    onChange={() => setHealthIssue("non")}
                                                />
                                                Non
                                            </label>
                                        </div>
                                    </fieldset>

                                    {healthIssue === "oui" && (
                                        <>
                                            <div className="form-field">
                                                <label htmlFor="health_issue_details">Si oui, lequel ?</label>
                                                <input
                                                    id="health_issue_details"
                                                    type="text"
                                                    name="health_issue_details"
                                                    className="form-input"
                                                    placeholder="Précisez"
                                                />
                                            </div>

                                            <div className="form-field">
                                                <label htmlFor="asthma">Asthme</label>
                                                <input
                                                    id="asthma"
                                                    type="text"
                                                    name="asthma"
                                                    className="form-input"
                                                    placeholder="Détails si nécessaire"
                                                />
                                            </div>

                                            <div className="form-field">
                                                <label htmlFor="food_allergies">Allergies alimentaires</label>
                                                <input
                                                    id="food_allergies"
                                                    type="text"
                                                    name="food_allergies"
                                                    className="form-input"
                                                    placeholder="Si oui, laquelle ?"
                                                />
                                            </div>

                                            <div className="form-field">
                                                <label htmlFor="adhd">Trouble d’attention / hyperactivité</label>
                                                <input
                                                    id="adhd"
                                                    type="text"
                                                    name="adhd"
                                                    className="form-input"
                                                    placeholder="Détails"
                                                />
                                            </div>

                                            <div className="form-field">
                                                <label htmlFor="autism">Autisme</label>
                                                <input
                                                    id="autism"
                                                    type="text"
                                                    name="autism"
                                                    className="form-input"
                                                    placeholder="Détails"
                                                />
                                            </div>

                                            <div className="form-field">
                                                <label htmlFor="development_disorder">
                                                    Trouble global du développement
                                                </label>
                                                <input
                                                    id="development_disorder"
                                                    type="text"
                                                    name="development_disorder"
                                                    className="form-input"
                                                    placeholder="Détails"
                                                />
                                            </div>
                                        </>
                                    )}

                                    <div className="form-field md:col-span-2">
                                        <label htmlFor="comment">Commentaire et note</label>
                                        <textarea
                                            id="comment"
                                            name="comment"
                                            rows="5"
                                            className="form-input form-textarea"
                                            placeholder="Ajoutez toute information utile concernant l’élève."
                                        />
                                    </div>
                                </div>
                            </fieldset>

                            <fieldset className="form-section">
                                <legend className="form-legend">
                                    <span className="themed-icon-box tone-primary inline-flex h-12 w-12 items-center justify-center rounded-2xl">
                                        <Users size={22} />
                                    </span>
                                    <div>
                                        <p className="form-kicker">2. Responsable 1</p>
                                        <h3 className="text-2xl font-bold" style={{ color: "var(--heading)" }}>
                                            Tuteur principal
                                        </h3>
                                    </div>
                                </legend>

                                <div className="mt-8 grid gap-5 md:grid-cols-2">
                                    <input
                                        type="text"
                                        name="guardian1_full_name"
                                        className="form-input"
                                        placeholder="Nom et prénom *"
                                        required
                                    />
                                    <input
                                        type="text"
                                        name="guardian1_phone"
                                        className="form-input"
                                        placeholder="Téléphone *"
                                        required
                                    />
                                    <input
                                        type="email"
                                        name="guardian1_email"
                                        className="form-input"
                                        placeholder="Email *"
                                        required
                                    />
                                    <input
                                        type="text"
                                        name="guardian1_job"
                                        className="form-input"
                                        placeholder="Profession"
                                    />
                                </div>
                            </fieldset>

                            <fieldset className="form-section">
                                <legend className="form-legend">
                                    <span className="themed-icon-box tone-accent inline-flex h-12 w-12 items-center justify-center rounded-2xl">
                                        <Users size={22} />
                                    </span>
                                    <div>
                                        <p className="form-kicker">3. Responsable 2</p>
                                        <h3 className="text-2xl font-bold" style={{ color: "var(--heading)" }}>
                                            Tuteur secondaire
                                        </h3>
                                    </div>
                                </legend>

                                <div className="mt-8 grid gap-5 md:grid-cols-2">
                                    <input
                                        type="text"
                                        name="guardian2_full_name"
                                        className="form-input"
                                        placeholder="Nom et prénom"
                                    />
                                    <input
                                        type="text"
                                        name="guardian2_phone"
                                        className="form-input"
                                        placeholder="Téléphone"
                                    />
                                    <input
                                        type="email"
                                        name="guardian2_email"
                                        className="form-input"
                                        placeholder="Email"
                                    />
                                    <input
                                        type="text"
                                        name="guardian2_job"
                                        className="form-input"
                                        placeholder="Profession"
                                    />
                                </div>
                            </fieldset>

                            <fieldset className="form-section">
                                <legend className="form-legend">
                                    <span className="themed-icon-box tone-warm inline-flex h-12 w-12 items-center justify-center rounded-2xl">
                                        <Upload size={22} />
                                    </span>
                                    <div>
                                        <p className="form-kicker">4. Pièces jointes</p>
                                        <h3 className="text-2xl font-bold" style={{ color: "var(--heading)" }}>
                                            Documents à joindre
                                        </h3>
                                    </div>
                                </legend>

                                <div className="mt-8 grid gap-5 md:grid-cols-2">
                                    <div className="form-field">
                                        <label htmlFor="school_report">Bulletin scolaire</label>
                                        <input
                                            id="school_report"
                                            type="file"
                                            name="school_report"
                                            accept=".pdf,.jpg,.jpeg,.png"
                                            className="form-file"
                                        />
                                    </div>

                                    <div className="form-field">
                                        <label htmlFor="birth_certificate">Extrait de naissance</label>
                                        <input
                                            id="birth_certificate"
                                            type="file"
                                            name="birth_certificate"
                                            accept=".pdf,.jpg,.jpeg,.png"
                                            className="form-file"
                                        />
                                    </div>

                                    <div className="form-field md:col-span-2">
                                        <label htmlFor="identity_photo">Photo d’identité récente</label>
                                        <input
                                            id="identity_photo"
                                            type="file"
                                            name="identity_photo"
                                            accept=".jpg,.jpeg,.png"
                                            className="form-file"
                                        />
                                    </div>
                                </div>
                            </fieldset>

                            {submitState.message && (
                                <div
                                    className={`form-alert ${submitState.type === "success" ? "is-success" : "is-error"
                                        }`}
                                >
                                    <div className="flex items-start gap-3">
                                        <span className="mt-0.5">
                                            {submitState.type === "success" ? (
                                                <CheckCircle2 size={20} />
                                            ) : (
                                                <AlertCircle size={20} />
                                            )}
                                        </span>
                                        <p className="leading-7">{submitState.message}</p>
                                    </div>
                                </div>
                            )}

                            <div className="form-submit-box">
                                <p style={{ color: "var(--text-soft)" }}>
                                    Après soumission, le service des admissions pourra étudier votre
                                    demande et vous recontacter pour la suite de la procédure.
                                </p>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="site-btn site-btn-primary mt-5 disabled:cursor-not-allowed disabled:opacity-70"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <LoaderCircle size={18} className="animate-spin" />
                                            Envoi en cours...
                                        </>
                                    ) : (
                                        <>
                                            Envoyer la pré-inscription
                                            <Send size={18} />
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}