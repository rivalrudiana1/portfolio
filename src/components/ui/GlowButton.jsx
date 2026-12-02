// Primitive tombol/link aksi. Dulu membawa blur glow + shine sweep; kini hover biasa
// sesuai DESIGN.md, warna fill memakai shade ulbi-orange-ink agar teks putih lolos AA.
const styles = {
  primary: 'bg-ulbi-orange-ink text-white hover:bg-[#933408] shadow-md',
  outline:
    'bg-transparent border-2 border-ulbi-blue text-ulbi-blue hover:bg-ulbi-blue hover:text-white dark:border-white/30 dark:text-white dark:hover:bg-white dark:hover:text-zinc-950',
};

const GlowButton = ({
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  icon,
  children,
  className = '',
  disabled = false,
  download = false,
}) => {
  const s = styles[variant] ?? styles.primary;
  const cls = `group inline-flex w-full sm:w-auto ${className}`;

  const inner = (
    <span
      className={`inline-flex w-full sm:w-auto items-center justify-center gap-2 px-8 py-3.5 rounded-full font-semibold transition-colors duration-200 ${s}`}
    >
      {children}
      {icon && (
        <span className="inline-flex transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
          {icon}
        </span>
      )}
    </span>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} download={download || undefined} className={cls}>
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${cls} disabled:opacity-60 disabled:cursor-not-allowed`}
    >
      {inner}
    </button>
  );
};

export default GlowButton;
