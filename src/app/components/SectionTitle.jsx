export default function SectionTitle({
  subtitle,
  title,
}) {
  return (
    <div className="mb-12">

      <p className="text-green-400 tracking-[0.3em] text-sm mb-3 uppercase">
        {subtitle}
      </p>

      <h2 className="text-white text-4xl md:text-5xl font-bold">
        {title}
      </h2>

    </div>
  );
}