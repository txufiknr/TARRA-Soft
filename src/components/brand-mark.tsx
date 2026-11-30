type BrandMarkProps = { light?: boolean; compact?: boolean };

export default function BrandMark({ light = false, compact = false }: BrandMarkProps) {
  return (
    <span className={`brand-lockup ${light ? "brand-lockup-light" : ""}`}>
      <svg className="brand-symbol" viewBox="0 0 120 120" role="img" aria-label="TARRA ribbon symbol">
        <defs>
          <linearGradient id="tarra-mark-top" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#7900df"/><stop offset="1" stopColor="#087cff"/></linearGradient>
          <linearGradient id="tarra-mark-fold" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#6800cf"/><stop offset="1" stopColor="#087cff"/></linearGradient>
        </defs>
        <path fill="url(#tarra-mark-top)" d="M12 47 22 27C27 17 36 12 48 12h61L98 35c-5 8-12 12-22 12H12Z"/>
        <path fill="#4b08bc" d="M42 108V74c0-17 11-28 29-29h28c-18 7-34 17-45 29-8 9-12 20-12 34Z"/>
        <path fill="url(#tarra-mark-fold)" d="m42 108 19-6c8-3 12-8 14-17l7-32c2-5 6-8 13-9-18 7-32 16-41 27-8 9-12 21-12 37Z"/>
      </svg>
      {!compact && <span className="brand-wordmark"><span>TARRA</span><span className="brand-soft">Soft</span></span>}
    </span>
  );
}
