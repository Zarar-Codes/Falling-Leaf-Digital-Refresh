export function ServiceAreaMap() {
  const markers = [
    { name: 'Newport', region: 'Northern Beaches', x: 358, y: 58 },
    { name: 'Bilgola', region: 'Northern Beaches', x: 365, y: 82 },
    { name: 'Beecroft', region: 'Northern Suburbs', x: 148, y: 156 },
    { name: 'Balgowlah Heights', region: 'Northern Beaches', x: 328, y: 204 },
    { name: 'Clontarf', region: 'Northern Beaches', x: 312, y: 222 },
    { name: 'Clovelly', region: 'Eastern Suburbs', x: 334, y: 320 },
  ];

  return (
    <div className="relative bg-[#ECE8DC] border border-[#D8CEBD] p-5 sm:p-7 overflow-hidden">
      <div className="flex items-center justify-between text-xs text-[#69785B] pb-4 border-b border-[#D8CEBD]">
        <span>Geographic Orientation · Sydney NSW</span>
        <span>Northern &amp; Eastern Suburbs</span>
      </div>

      <svg
        viewBox="0 0 460 390"
        className="w-full h-auto mt-3"
        role="img"
        aria-label="Schematic orientation map of Sydney’s Northern and Eastern suburbs showing portfolio locations Newport, Bilgola, Beecroft, Balgowlah Heights, Clontarf and Clovelly"
      >
        {/* Tasman Sea background tint */}
        <rect x="0" y="0" width="460" height="390" fill="#E3E6DF" />

        {/* Schematic Sydney Landmass (Northern Suburbs, Northern Beaches, Eastern Suburbs) */}
        <path
          d="M0 0 H374 L388 32 L382 72 L374 114 L362 152 L352 198 L338 228 L314 236 L296 226 L278 242 L316 254 L344 260 L358 292 L348 332 L334 368 L310 390 H0 Z"
          fill="#F2F0E8"
          stroke="#C7BEAA"
          strokeWidth="1.2"
        />

        {/* Sydney Harbour / Middle Harbour water inlet schematic */}
        <path
          d="M342 246 C318 250, 294 264, 260 272 C228 280, 198 274, 174 282 C202 268, 236 256, 268 246 C288 240, 314 232, 342 246 Z"
          fill="#DDE3DC"
          stroke="#C2CBBF"
          strokeWidth="1"
        />

        {/* Subtle topographic contour arcs */}
        <path
          d="M40 90 Q175 110 310 60"
          fill="none"
          stroke="#D8CEBD"
          strokeWidth="0.9"
          strokeDasharray="3 5"
        />
        <path
          d="M20 190 Q165 200 295 165"
          fill="none"
          stroke="#D8CEBD"
          strokeWidth="0.9"
          strokeDasharray="3 5"
        />
        <path
          d="M55 320 Q185 305 318 310"
          fill="none"
          stroke="#D8CEBD"
          strokeWidth="0.9"
          strokeDasharray="3 5"
        />

        {/* Regional Orientation Labels */}
        <text
          x="212"
          y="108"
          fill="#69785B"
          fontSize="10"
          fontFamily="Sora, sans-serif"
          letterSpacing="1.2"
        >
          NORTHERN BEACHES
        </text>
        <text
          x="74"
          y="206"
          fill="#69785B"
          fontSize="10"
          fontFamily="Sora, sans-serif"
          letterSpacing="1.2"
        >
          NORTHERN SUBURBS
        </text>
        <text
          x="196"
          y="346"
          fill="#69785B"
          fontSize="10"
          fontFamily="Sora, sans-serif"
          letterSpacing="1.2"
        >
          EASTERN SUBURBS
        </text>
        <text
          x="384"
          y="200"
          fill="#7B887C"
          fontSize="9"
          fontFamily="Manrope, sans-serif"
        >
          Tasman Sea
        </text>

        {/* Verified Portfolio Location Markers */}
        {markers.map((marker) => {
          const labelLeft = marker.x > 300;
          return (
            <g key={marker.name}>
              <circle cx={marker.x} cy={marker.y} r="4.5" fill="#253C32" />
              <circle cx={marker.x} cy={marker.y} r="8.5" fill="none" stroke="#253C32" strokeOpacity="0.28" />
              <text
                x={labelLeft ? marker.x - 13 : marker.x + 12}
                y={marker.y + 3.5}
                textAnchor={labelLeft ? 'end' : 'start'}
                fill="#292D29"
                fontSize="11"
                fontWeight="500"
                fontFamily="Manrope, sans-serif"
              >
                {marker.name}
              </text>
            </g>
          );
        })}

        {/* Minimalist North Compass Indicator */}
        <g transform="translate(418, 344)">
          <line x1="0" y1="16" x2="0" y2="-16" stroke="#69785B" strokeWidth="1" />
          <path d="M-3.5 -10 L0 -17 L3.5 -10" fill="none" stroke="#69785B" strokeWidth="1" />
          <text
            x="0"
            y="-22"
            textAnchor="middle"
            fill="#69785B"
            fontSize="9"
            fontFamily="Sora, sans-serif"
          >
            N
          </text>
        </g>
      </svg>

      <p className="mt-3 text-[11px] text-[#525852]">
        Schematic orientation only. Verified portfolio locations are marked within Falling Leaf Landscapes’ Northern and Eastern Sydney service regions.
      </p>
    </div>
  );
}
