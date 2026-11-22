/**
 * Original flat illustration: a Swiftgigs pro getting a job done — wrench in hand,
 * working on a sign board. Pure SVG + CSS animation (see globals.css), safe for server components.
 * variant "lost" => the board reads 404 (page being fixed); "loading" => a progress bar fills.
 */
export function TaskIllustration({
  variant = 'loading',
  className = '',
}: {
  variant?: 'loading' | 'lost';
  className?: string;
}) {
  const brand = '#8657a2';
  const brandDark = '#5f3a78';
  const brandLight = '#e6d6f0';
  const amber = '#f4b740';
  const skin = '#c68a5b';
  const wa = '#25D366';

  return (
    <svg
      viewBox="0 0 420 300"
      role="img"
      aria-label={variant === 'lost' ? 'A Swiftgigs pro fixing the missing page' : 'A Swiftgigs pro getting things ready'}
      className={className}
    >
      <ellipse cx="215" cy="262" rx="190" ry="12" fill={brand} fillOpacity="0.08" />

      {/* clouds */}
      <g fill="currentColor" fillOpacity="0.07">
        <rect x="30" y="96" width="60" height="13" rx="6.5" />
        <rect x="48" y="116" width="42" height="11" rx="5.5" />
        <rect x="318" y="14" width="56" height="12" rx="6" />
      </g>

      {/* WhatsApp-style task bubble */}
      <g className="sg-float" style={{ transformOrigin: '70px 50px' }}>
        <path d="M30 28 h76 a12 12 0 0 1 12 12 v22 a12 12 0 0 1 -12 12 h-48 l-14 12 v-12 h-14 a12 12 0 0 1 -12 -12 v-22 a12 12 0 0 1 12 -12z" fill={wa} />
        <path d="M54 52 l9 9 l17 -18" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* sign board on two posts */}
      <rect x="272" y="168" width="9" height="90" rx="3" fill={brandDark} />
      <rect x="342" y="168" width="9" height="90" rx="3" fill={brandDark} />
      <rect x="236" y="52" width="152" height="118" rx="16" fill="#fff" stroke={brand} strokeWidth="5" />
      <rect x="236" y="52" width="152" height="30" rx="16" fill={brandLight} />
      <rect x="236" y="66" width="152" height="16" fill={brandLight} />
      <circle cx="254" cy="67" r="3.5" fill={brand} />
      <circle cx="268" cy="67" r="3.5" fill={brand} fillOpacity="0.5" />
      <circle cx="282" cy="67" r="3.5" fill={brand} fillOpacity="0.25" />
      {variant === 'lost' ? (
        <>
          <text x="312" y="130" textAnchor="middle" fontSize="44" fontWeight="800" fill={brand} fontFamily="inherit">404</text>
          <rect x="268" y="146" width="88" height="7" rx="3.5" fill={brand} fillOpacity="0.18" />
        </>
      ) : (
        <>
          <rect x="260" y="112" width="104" height="12" rx="6" fill={brand} fillOpacity="0.15" />
          <rect className="sg-progress" x="260" y="112" width="104" height="12" rx="6" fill={brand} />
          <rect x="278" y="140" width="68" height="7" rx="3.5" fill={brand} fillOpacity="0.18" />
        </>
      )}

      {/* sparks where the wrench works */}
      <g stroke={amber} strokeWidth="4" strokeLinecap="round">
        <line className="sg-spark" x1="238" y1="94" x2="228" y2="86" />
        <line className="sg-spark" x1="240" y1="104" x2="228" y2="104" style={{ animationDelay: '0.15s' }} />
        <line className="sg-spark" x1="238" y1="114" x2="228" y2="122" style={{ animationDelay: '0.3s' }} />
      </g>

      {/* toolbox on the ground */}
      <g>
        <rect x="64" y="232" width="46" height="26" rx="5" fill={amber} />
        <rect x="64" y="242" width="46" height="4" fill="#d99a1f" />
        <rect x="80" y="226" width="14" height="8" rx="3" fill="none" stroke="currentColor" strokeWidth="3.5" />
        <rect x="84" y="240" width="6" height="8" rx="1.5" fill="#d99a1f" />
      </g>

      {/* worker */}
      <g>
        <rect x="134" y="196" width="15" height="58" rx="7" fill="currentColor" />
        <rect x="156" y="196" width="15" height="58" rx="7" fill="currentColor" />
        <rect x="128" y="250" width="26" height="9" rx="4.5" fill={brandDark} />
        <rect x="152" y="250" width="26" height="9" rx="4.5" fill={brandDark} />
        <path d="M122 124 Q151 110 180 124 L176 204 L126 204 Z" fill={brand} />
        <rect x="124" y="190" width="54" height="11" rx="3" fill={amber} />
        <rect x="156" y="196" width="12" height="14" rx="3" fill={amber} />
        <line x1="127" y1="134" x2="116" y2="184" stroke={brand} strokeWidth="12" strokeLinecap="round" />
        <circle cx="115" cy="188" r="6.5" fill={skin} />
        <circle cx="151" cy="94" r="17" fill={skin} />
        <path d="M133 92 a18 18 0 0 1 36 0 Z" fill={amber} />
        <rect x="160" y="89" width="23" height="6" rx="3" fill={amber} />
        <g className="sg-swing" style={{ transformOrigin: '174px 132px' }}>
          <line x1="174" y1="132" x2="224" y2="108" stroke={brand} strokeWidth="12" strokeLinecap="round" />
          <circle cx="226" cy="107" r="6.5" fill={skin} />
          <line x1="226" y1="107" x2="246" y2="92" stroke="#aeb0bd" strokeWidth="7" strokeLinecap="round" />
          <circle cx="249" cy="89" r="9" fill="none" stroke="#aeb0bd" strokeWidth="6" />
          <rect x="244" y="80" width="9" height="9" fill="#fff" />
        </g>
      </g>
    </svg>
  );
}
