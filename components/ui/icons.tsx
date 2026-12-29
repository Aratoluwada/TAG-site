type IconProps = { size?: number; className?: string };

/** The site's own small icon set, drawn with square ends to match the logo. */
function Icon({ size = 18, className, path }: IconProps & { path: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" height={size} stroke="currentColor" strokeWidth={2} viewBox="0 0 20 20" width={size}>
      <path d={path} />
    </svg>
  );
}

export const ArrowOut = (props: IconProps) => <Icon path="M5 15 15 5M7 5h8v8" {...props} />;
export const ArrowBack = (props: IconProps) => <Icon path="M17 10H4M9 5l-5 5 5 5" {...props} />;
export const MenuIcon = (props: IconProps) => <Icon path="M2 6h16M2 14h16" {...props} />;
export const CloseIcon = (props: IconProps) => <Icon path="m4 4 12 12M16 4 4 16" {...props} />;
