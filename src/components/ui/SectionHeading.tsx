interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-12 md:mb-16 ${
        align === "center" ? "text-center" : "text-left"
      } ${className}`}
    >
      <h2 className="font-heading text-2xl md:text-4xl font-bold text-text-primary tracking-heading uppercase">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm md:text-base text-gold tracking-wide">
          {subtitle}
        </p>
      )}
      <div
        className={`mt-4 h-px w-16 bg-gold ${
          align === "center" ? "mx-auto" : ""
        }`}
      />
    </div>
  );
}
