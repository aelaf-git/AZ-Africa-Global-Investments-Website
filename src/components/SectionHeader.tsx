type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
  light?: boolean;
  compact?: boolean;
};

const SectionHeader = ({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
  compact = false,
}: SectionHeaderProps) => {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`${compact ? 'mb-6' : 'mb-14'} max-w-2xl ${alignment}`}>
      {eyebrow ? (
        <p className={`section-eyebrow mb-3 ${align === 'center' ? 'justify-center' : ''}`}>
          <span className="h-px w-6 bg-accent" aria-hidden />
          {eyebrow}
        </p>
      ) : null}
      <h2 className={`text-3xl md:text-4xl font-bold ${light ? 'text-white' : 'text-navy'}`}>
        {title}
      </h2>
      <div className={`section-rule ${align === 'left' ? 'mx-0' : ''}`} />
      {description ? (
        <p className={`mt-5 text-base md:text-lg leading-relaxed ${light ? 'text-white/80' : 'text-muted-foreground'}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
};

export default SectionHeader;
