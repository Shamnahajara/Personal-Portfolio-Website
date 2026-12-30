/** Flat signature sunflower mark for the wordmark */
export function SunflowerMark({ size = 18, className = '' }: { size?: number; className?: string }) {
  const angles = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      {angles.map((a, i) => {
        const rad = (a * Math.PI) / 180;
        const cx = 12 + 6.5 * Math.sin(rad);
        const cy = 12 - 6.5 * Math.cos(rad);
        return (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx="2.4"
            ry="4.2"
            fill="#E0AC24"
            transform={`rotate(${a}, ${cx}, ${cy})`}
          />
        );
      })}
      <circle cx="12" cy="12" r="4.6" fill="#3D2A10" />
    </svg>
  );
}
