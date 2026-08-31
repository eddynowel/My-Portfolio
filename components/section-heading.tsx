type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  id?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
}: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <span className="section-heading__eyebrow">{eyebrow}</span>
      <h2 id={id}>{title}</h2>
      <p className="lead">{description}</p>
    </div>
  );
}
