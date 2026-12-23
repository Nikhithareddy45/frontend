export default function SectionHeading({
  title,
  subtitle,
  align = "left",
}: {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <h2 className="font-heading text-3xl text-(--color-accent) sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-2 text-sm text-(--color-text)/70 sm:text-base ${
            align === "center" ? "mx-auto max-w-xl" : "max-w-xl"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
