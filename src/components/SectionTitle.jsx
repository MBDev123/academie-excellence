export default function SectionTitle({ title, subtitle, align = "center" }) {
    const alignmentClass =
        align === "left" ? "text-left items-start" : "text-center items-center";

    return (
        <div className={`section-title mb-10 flex flex-col ${alignmentClass}`}>
            <h2 className="section-title-heading">{title}</h2>

            {subtitle && <p className="section-title-subtitle">{subtitle}</p>}
        </div>
    );
}