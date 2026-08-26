import React from 'react';

export default function HeroIllustration() {
  return (
    <div className="relative w-full max-w-md lg:max-w-lg xl:max-w-xl float-gentle">
      <svg
        viewBox="0 0 480 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-xl"
        aria-label="Ilustración andina con montañas, sol naciente y elementos culturales peruanos"
        role="img"
      >
        {/* Sky background */}
        <defs>
          <radialGradient id="skyGrad" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFF4D6" />
            <stop offset="60%" stopColor="#FFE4B5" />
            <stop offset="100%" stopColor="#F5D08A" />
          </radialGradient>
          <radialGradient id="sunGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFD166" />
            <stop offset="60%" stopColor="#F4A623" />
            <stop offset="100%" stopColor="#C1440E" />
          </radialGradient>
          <linearGradient id="mountainFarGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8B6E4E" />
            <stop offset="100%" stopColor="#6B4C2A" />
          </linearGradient>
          <linearGradient id="mountainNearGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5A3E2B" />
            <stop offset="100%" stopColor="#3D2718" />
          </linearGradient>
          <linearGradient id="fieldGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5A8F6E" />
            <stop offset="100%" stopColor="#3D6B4F" />
          </linearGradient>
          <linearGradient id="pathGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DEB887" />
            <stop offset="100%" stopColor="#C4956A" />
          </linearGradient>
        </defs>

        {/* Sky */}
        <rect width="480" height="480" fill="url(#skyGrad)" rx="24" />

        {/* Sun rays */}
        {Array.from({ length: 12 })?.map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180;
          const x1 = 240 + Math.cos(angle) * 60;
          const y1 = 180 + Math.sin(angle) * 60;
          const x2 = 240 + Math.cos(angle) * 110;
          const y2 = 180 + Math.sin(angle) * 110;
          return (
            <line
              key={`sun-ray-${i}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#F4A623"
              strokeWidth={i % 2 === 0 ? 2.5 : 1.5}
              strokeLinecap="round"
              opacity={0.6}
            />
          );
        })}

        {/* Sun */}
        <circle cx="240" cy="180" r="52" fill="url(#sunGrad)" className="sun-pulse" />
        <circle cx="240" cy="180" r="40" fill="#FFD166" opacity={0.9} />
        <circle cx="240" cy="180" r="28" fill="#FFF4D6" opacity={0.7} />

        {/* Far mountains */}
        <path
          d="M0 280 L80 200 L140 240 L200 190 L260 230 L320 185 L380 225 L440 195 L480 220 L480 320 L0 320Z"
          fill="url(#mountainFarGrad)"
          opacity={0.75}
        />

        {/* Snow caps far */}
        <path d="M80 200 L95 218 L65 218Z" fill="white" opacity={0.8} />
        <path d="M200 190 L215 210 L185 210Z" fill="white" opacity={0.8} />
        <path d="M320 185 L337 207 L303 207Z" fill="white" opacity={0.8} />

        {/* Near mountains */}
        <path
          d="M0 340 L100 250 L160 290 L230 240 L300 285 L370 245 L430 275 L480 255 L480 380 L0 380Z"
          fill="url(#mountainNearGrad)"
        />

        {/* Snow caps near */}
        <path d="M100 250 L118 275 L82 275Z" fill="white" opacity={0.9} />
        <path d="M230 240 L250 268 L210 268Z" fill="white" opacity={0.9} />
        <path d="M370 245 L388 270 L352 270Z" fill="white" opacity={0.9} />

        {/* Green fields */}
        <path
          d="M0 380 L480 380 L480 440 Q360 420 240 430 Q120 440 0 420Z"
          fill="url(#fieldGrad)"
        />

        {/* Path / road */}
        <path
          d="M200 480 L220 430 L240 420 L260 430 L280 480Z"
          fill="url(#pathGrad)"
          opacity={0.7}
        />

        {/* Terraced fields (andenes) */}
        {[0, 1, 2]?.map((i) => (
          <rect
            key={`terrace-${i}`}
            x={60 + i * 15}
            y={365 + i * 8}
            width={80 - i * 10}
            height={5}
            fill="#5A8F6E"
            rx={2}
            opacity={0.6}
          />
        ))}
        {[0, 1, 2]?.map((i) => (
          <rect
            key={`terrace-right-${i}`}
            x={340 + i * 10}
            y={360 + i * 8}
            width={70 - i * 10}
            height={5}
            fill="#5A8F6E"
            rx={2}
            opacity={0.6}
          />
        ))}

        {/* Textile border strip */}
        <rect x="0" y="430" width="480" height="14" fill="#C1440E" opacity={0.9} rx="0" />
        {Array.from({ length: 20 })?.map((_, i) => (
          <rect
            key={`textile-${i}`}
            x={i * 24}
            y={430}
            width={12}
            height={14}
            fill={i % 3 === 0 ? '#D4A017' : i % 3 === 1 ? '#3D6B4F' : '#C1440E'}
            opacity={0.9}
          />
        ))}

        {/* Bird silhouettes */}
        <path d="M140 155 Q145 148 150 155 Q155 148 160 155" stroke="#8B6E4E" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M300 140 Q305 133 310 140 Q315 133 320 140" stroke="#8B6E4E" strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* Small decorative dots (stars) */}
        {[[70, 120], [380, 100], [420, 140], [50, 150], [160, 100]]?.map(([cx, cy], i) => (
          <circle key={`star-${i}`} cx={cx} cy={cy} r={2.5} fill="#FFD166" opacity={0.6} />
        ))}

        {/* Floating vocabulary card */}
        <rect x="300" y="60" width="145" height="70" rx="12" fill="white" opacity={0.95} />
        <rect x="300" y="60" width="145" height="70" rx="12" stroke="#DCC9A8" strokeWidth="1.5" />
        <text x="313" y="82" fontFamily="sans-serif" fontSize="9" fill="#7A5C44" fontWeight="600" letterSpacing="1">QUECHUA</text>
        <text x="313" y="100" fontFamily="sans-serif" fontSize="16" fill="#C1440E" fontWeight="800">Allianchu</text>
        <text x="313" y="118" fontFamily="sans-serif" fontSize="11" fill="#7A5C44">¿Cómo estás?</text>

        {/* Small book icon card */}
        <rect x="30" y="80" width="110" height="58" rx="10" fill="white" opacity={0.9} />
        <rect x="30" y="80" width="110" height="58" rx="10" stroke="#DCC9A8" strokeWidth="1.5" />
        <text x="44" y="100" fontFamily="sans-serif" fontSize="9" fill="#7A5C44" fontWeight="600" letterSpacing="1">APRENDISTE</text>
        <text x="44" y="118" fontFamily="sans-serif" fontSize="18" fill="#3D6B4F" fontWeight="800">32 palabras</text>

        {/* Decorative geometric Andean pattern in corner */}
        <g transform="translate(400, 390)" opacity={0.4}>
          <rect x="0" y="0" width="10" height="10" fill="#C1440E" />
          <rect x="10" y="0" width="10" height="10" fill="#D4A017" />
          <rect x="0" y="10" width="10" height="10" fill="#D4A017" />
          <rect x="10" y="10" width="10" height="10" fill="#C1440E" />
          <rect x="20" y="0" width="10" height="10" fill="#3D6B4F" />
          <rect x="20" y="10" width="10" height="10" fill="#C1440E" />
        </g>
      </svg>
    </div>
  );
}