import React from 'react';

export type BackdropVariant =
  | 'browser'
  | 'migration'
  | 'ai'
  | 'mobile'
  | 'api'
  | 'effort'
  | 'wealth'
  | 'chart'
  | 'cicd'
  | 'coverage'
  | 'hybrid'
  | 'shadowdom'
  | 'perf'
  | 'terminal';

interface MarqueeBackdropProps {
  variant: BackdropVariant;
  strokeColor: string;
  glowColor: string;
}

export const MarqueeBackdrop: React.FC<MarqueeBackdropProps> = ({
  variant,
  strokeColor,
  glowColor,
}) => {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 270"
      fill="none"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-75 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-[1.04]"
    >
      <defs>
        <linearGradient id={`grad-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={strokeColor} stopOpacity="0.9" />
          <stop offset="100%" stopColor={glowColor} stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id={`fill-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={glowColor} stopOpacity="0.28" />
          <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
        </linearGradient>
      </defs>

      {variant === 'browser' && (
        <g>
          {/* Back window */}
          <rect
            x="210"
            y="24"
            width="175"
            height="120"
            rx="12"
            stroke={strokeColor}
            strokeOpacity="0.22"
            strokeWidth="1.4"
            fill={glowColor}
            fillOpacity="0.04"
          />
          <line x1="210" y1="46" x2="385" y2="46" stroke={strokeColor} strokeOpacity="0.18" />
          <circle cx="224" cy="35" r="2.5" fill={strokeColor} fillOpacity="0.45" />
          <circle cx="234" cy="35" r="2.5" fill={glowColor} fillOpacity="0.55" />
          {/* Front floating window */}
          <g className="mq-float-slow">
            <rect
              x="240"
              y="52"
              width="160"
              height="126"
              rx="12"
              stroke={`url(#grad-${variant})`}
              strokeWidth="1.5"
              fill="#141418"
              fillOpacity="0.55"
            />
            <line x1="240" y1="74" x2="400" y2="74" stroke={strokeColor} strokeOpacity="0.28" />
            {/* 4 of 5 rows passing (literally 80% automated!) */}
            {[88, 106, 124, 142, 160].map((y, i) => {
              const isAutomated = i < 4;
              return (
                <g key={y}>
                  <circle
                    cx="262"
                    cy={y}
                    r="4.5"
                    stroke={isAutomated ? glowColor : strokeColor}
                    strokeOpacity={isAutomated ? 0.9 : 0.25}
                    strokeWidth="1.4"
                    className={isAutomated ? 'mq-pulse' : undefined}
                    style={{ animationDelay: `${i * 0.3}s` }}
                  />
                  {isAutomated && (
                    <path d={`M259.8 ${y} l1.8 1.8 3.2 -3.6`} stroke={strokeColor} strokeWidth="1.2" strokeLinecap="round" />
                  )}
                  <rect
                    x="276"
                    y={y - 3}
                    width={98 - i * 8}
                    height="6"
                    rx="3"
                    fill={isAutomated ? glowColor : strokeColor}
                    fillOpacity={isAutomated ? undefined : 0.12}
                    className={isAutomated ? 'mq-bar' : undefined}
                    style={{ animationDelay: `${i * 0.3}s` }}
                  />
                </g>
              );
            })}
          </g>
        </g>
      )}

      {variant === 'migration' && (
        <g>
          {/* Exact 25% (90 deg) progress arc */}
          <circle cx="322" cy="110" r="72" stroke={strokeColor} strokeOpacity="0.14" strokeWidth="11" />
          <path
            d="M 322 38 A 72 72 0 0 1 394 110"
            stroke={`url(#grad-${variant})`}
            strokeWidth="11"
            strokeLinecap="round"
            className="mq-pulse"
          />
          {/* Source (V) to Target (C) flowing transfer */}
          <path
            d="M 206 110 H 302"
            stroke={glowColor}
            strokeOpacity="0.82"
            strokeWidth="2.2"
            strokeDasharray="8 6"
            className="mq-dash-flow"
            style={{ animationDuration: '1.35s' }}
          />
          <path
            d="M 216 86 C 248 86, 256 110, 294 110"
            stroke={strokeColor}
            strokeOpacity="0.4"
            strokeWidth="1.4"
            strokeDasharray="5 6"
            className="mq-dash-flow"
          />
          <path
            d="M 216 134 C 248 134, 256 110, 294 110"
            stroke={strokeColor}
            strokeOpacity="0.34"
            strokeWidth="1.4"
            strokeDasharray="5 6"
            className="mq-dash-flow"
            style={{ animationDuration: '2.1s' }}
          />
          {/* V node */}
          <rect x="178" y="92" width="36" height="36" rx="9" stroke={strokeColor} strokeOpacity="0.55" fill="#141418" strokeWidth="1.5" />
          <text x="196" y="116" textAnchor="middle" fill={strokeColor} fillOpacity="0.7" fontSize="16" fontFamily="ui-monospace, monospace" fontWeight="700">
            V
          </text>
          {/* C node */}
          <circle cx="322" cy="110" r="22" fill={glowColor} fillOpacity="0.24" stroke={glowColor} strokeWidth="2" className="mq-pulse" />
          <text x="322" y="116" textAnchor="middle" fill={strokeColor} fontSize="16" fontFamily="ui-monospace, monospace" fontWeight="700">
            C
          </text>
        </g>
      )}

      {variant === 'ai' && (
        <g>
          {/* Breathing code lines */}
          {[40, 56, 72, 88, 104, 120, 136, 152, 168].map((y, i) => (
            <rect
              key={y}
              x={216 + (i % 3 === 1 ? 18 : i % 3 === 2 ? 32 : 0)}
              y={y}
              width={[92, 120, 84, 132, 70, 108, 64, 118, 80][i]}
              height="5"
              rx="2.5"
              fill={i === 3 || i === 5 || i === 7 ? glowColor : strokeColor}
              className="mq-bar"
              style={{ animationDelay: `${i * 0.22}s` }}
            />
          ))}
          {/* Twinkling AI Sparkles & constellation */}
          <path
            d="M342 36 L347 52 L363 57 L347 62 L342 78 L337 62 L321 57 L337 52 Z"
            fill={glowColor}
            fillOpacity="0.45"
            stroke={strokeColor}
            strokeOpacity="0.75"
            strokeWidth="1.2"
            className="mq-twinkle"
          />
          <path
            d="M376 84 L379 93 L388 96 L379 99 L376 108 L373 99 L364 96 L373 93 Z"
            fill={strokeColor}
            fillOpacity="0.65"
            className="mq-twinkle"
            style={{ animationDelay: '0.9s' }}
          />
          <line x1="342" y1="78" x2="376" y2="84" stroke={strokeColor} strokeOpacity="0.34" strokeDasharray="3 4" className="mq-dash-flow" />
          <circle cx="318" cy="112" r="3.5" fill={glowColor} fillOpacity="0.75" className="mq-pulse" />
          <line x1="342" y1="78" x2="318" y2="112" stroke={glowColor} strokeOpacity="0.38" strokeDasharray="3 4" className="mq-dash-flow" />
        </g>
      )}

      {variant === 'mobile' && (
        <g>
          <g className="mq-float">
            <g transform="rotate(-12 318 118)">
              <rect
                x="266"
                y="22"
                width="104"
                height="196"
                rx="20"
                stroke={`url(#grad-${variant})`}
                strokeWidth="2"
                fill="#141418"
                fillOpacity="0.5"
              />
              <rect x="301" y="34" width="34" height="5" rx="2.5" fill={strokeColor} fillOpacity="0.35" />
              {/* Sweeping stability heartbeat line */}
              <path
                d="M276 124 L296 124 L305 100 L316 146 L326 112 L334 124 L360 124"
                stroke={strokeColor}
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mq-ecg"
              />
              {/* Pulsing shield check */}
              <circle
                cx="318"
                cy="78"
                r="14"
                stroke={glowColor}
                strokeOpacity="0.65"
                strokeWidth="1.5"
                fill={glowColor}
                fillOpacity="0.14"
                className="mq-pulse"
              />
              <path d="M312 78 l4 4 8 -8" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
          {/* Floating orbit ring */}
          <ellipse
            cx="318"
            cy="126"
            rx="108"
            ry="30"
            stroke={strokeColor}
            strokeOpacity="0.24"
            strokeWidth="1.2"
            strokeDasharray="8 6"
            className="mq-dash-flow"
            transform="rotate(14 318 126)"
          />
        </g>
      )}

      {variant === 'api' && (
        <g>
          {/* Curly braces */}
          <text
            x="220"
            y="148"
            fill={strokeColor}
            fillOpacity="0.16"
            fontSize="138"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
            fontWeight="700"
          >
            {'{'}
          </text>
          <text
            x="338"
            y="148"
            fill={strokeColor}
            fillOpacity="0.16"
            fontSize="138"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
            fontWeight="700"
          >
            {'}'}
          </text>
          {/* Stacked floating database cylinders */}
          {[138, 108, 78].map((cy, i) => (
            <g
              key={cy}
              className="mq-float"
              style={{ animationDelay: `${i * 0.4}s`, animationDuration: '4s' }}
            >
              <path
                d={`M274 ${cy} v18 c0 8 20 14 44 14 s44 -6 44 -14 v-18`}
                stroke={strokeColor}
                strokeOpacity={0.3 + i * 0.08}
                strokeWidth="1.4"
                fill={glowColor}
                fillOpacity={0.07 + i * 0.04}
              />
              <ellipse
                cx="318"
                cy={cy}
                rx="44"
                ry="12"
                stroke={`url(#grad-${variant})`}
                strokeWidth="1.5"
                fill="#141418"
                fillOpacity="0.6"
              />
            </g>
          ))}
        </g>
      )}

      {variant === 'effort' && (
        <g>
          {/* Semi-circular gauge */}
          <path
            d="M 226 168 A 96 96 0 0 1 402 168"
            stroke={strokeColor}
            strokeOpacity="0.16"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M 226 168 A 96 96 0 0 1 314 72"
            stroke={`url(#grad-${variant})`}
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray="12 6"
            className="mq-dash-flow"
          />
          {/* Tick marks */}
          {[0, 30, 60, 90, 120, 150, 180].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x1 = 314 - Math.cos(rad) * 76;
            const y1 = 168 - Math.sin(rad) * 76;
            const x2 = 314 - Math.cos(rad) * 82;
            const y2 = 168 - Math.sin(rad) * 82;
            return (
              <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke={strokeColor} strokeOpacity="0.4" strokeWidth="1.8" />
            );
          })}
          {/* Sweeping Needle */}
          <g className="mq-needle">
            <line x1="314" y1="168" x2="314" y2="96" stroke={strokeColor} strokeOpacity="0.85" strokeWidth="2.6" strokeLinecap="round" />
          </g>
          <circle cx="314" cy="168" r="8" fill={glowColor} fillOpacity="0.6" stroke={strokeColor} strokeWidth="2" className="mq-pulse" />
        </g>
      )}

      {variant === 'wealth' && (
        <g>
          {/* Breathing ascending bars */}
          {[
            { x: 228, h: 46 },
            { x: 258, h: 72 },
            { x: 288, h: 98 },
            { x: 318, h: 122 },
            { x: 348, h: 148 },
          ].map((b, i) => (
            <rect
              key={b.x}
              x={b.x}
              y={192 - b.h}
              width="20"
              height={b.h}
              rx="6"
              fill={i >= 3 ? glowColor : strokeColor}
              stroke={strokeColor}
              strokeOpacity="0.28"
              className="mq-bar"
              style={{ animationDelay: `${i * 0.28}s` }}
            />
          ))}
          {/* Floating Vault Shield */}
          <g className="mq-float-slow">
            <path
              d="M328 28 L382 48 V98 C382 136 355 162 328 174 C301 162 274 136 274 98 V48 Z"
              stroke={`url(#grad-${variant})`}
              strokeWidth="1.9"
              fill="none"
            />
            <path
              d="M312 98 l12 12 22 -24"
              stroke={strokeColor}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mq-pulse"
            />
          </g>
        </g>
      )}

      {variant === 'chart' && (
        <g>
          {/* Subtle grid */}
          {[56, 92, 128, 164].map((y) => (
            <line key={y} x1="196" y1={y} x2="404" y2={y} stroke={strokeColor} strokeOpacity="0.12" strokeDasharray="4 4" />
          ))}
          {/* Area fill */}
          <path
            d="M198 164 L242 146 L284 150 L324 106 L364 84 L400 44 L400 180 L198 180 Z"
            fill={`url(#fill-${variant})`}
          />
          {/* Rising base line */}
          <path
            d="M198 164 L242 146 L284 150 L324 106 L364 84 L400 44"
            stroke={`url(#grad-${variant})`}
            strokeWidth="2.2"
            strokeOpacity="0.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Traveling energy pulse along line */}
          <path
            d="M198 164 L242 146 L284 150 L324 106 L364 84 L400 44"
            stroke={strokeColor}
            strokeWidth="2.6"
            strokeDasharray="16 24"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mq-dash-flow"
          />
          {/* Pulsing data nodes */}
          {[
            [242, 146],
            [284, 150],
            [324, 106],
            [364, 84],
            [400, 44],
          ].map(([cx, cy], i) => (
            <circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r="4.5"
              fill="#141418"
              stroke={strokeColor}
              strokeWidth="2"
              className="mq-pulse"
              style={{ animationDelay: `${i * 0.25}s` }}
            />
          ))}
        </g>
      )}

      {variant === 'cicd' && (
        <g>
          {/* Main trunk */}
          <path d="M180 120 H404" stroke={strokeColor} strokeOpacity="0.4" strokeWidth="2.2" />
          {/* Flowing branch pipeline */}
          <path
            d="M220 120 C248 120, 248 64, 286 64 H324 C354 64, 354 120, 382 120"
            stroke={glowColor}
            strokeOpacity="0.82"
            strokeWidth="2.2"
            strokeDasharray="10 6"
            className="mq-dash-flow"
          />
          <path
            d="M250 120 C272 120, 276 168, 306 168 H344 C366 168, 370 120, 392 120"
            stroke={strokeColor}
            strokeOpacity="0.34"
            strokeWidth="1.6"
            strokeDasharray="5 6"
            className="mq-dash-flow"
            style={{ animationDuration: '2.4s' }}
          />
          {/* Pipeline stage nodes */}
          {[
            [220, 120],
            [286, 64],
            [324, 64],
            [306, 168],
            [382, 120],
          ].map(([cx, cy], i) => (
            <g
              key={`${cx}-${cy}`}
              className="mq-pulse"
              style={{ animationDelay: `${i * 0.3}s` }}
            >
              <circle cx={cx} cy={cy} r="10" fill={i === 4 ? glowColor : '#141418'} fillOpacity={i === 4 ? 0.38 : 0.9} stroke={strokeColor} strokeWidth="2" />
              <circle cx={cx} cy={cy} r="3.5" fill={strokeColor} />
            </g>
          ))}
        </g>
      )}

      {variant === 'coverage' && (
        <g>
          {/* Slowly spinning coverage ring */}
          <circle cx="322" cy="112" r="76" stroke={strokeColor} strokeOpacity="0.14" strokeWidth="10" />
          <circle
            cx="322"
            cy="112"
            r="76"
            stroke={`url(#grad-${variant})`}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray="452 478"
            className="mq-spin-slow"
          />
          {/* Floating isometric stacked layers */}
          {[126, 112, 98].map((y, i) => (
            <path
              key={y}
              d={`M322 ${y - 22} L364 ${y} L322 ${y + 22} L280 ${y} Z`}
              fill={glowColor}
              fillOpacity={0.08 + i * 0.06}
              stroke={strokeColor}
              strokeOpacity={0.3 + i * 0.16}
              strokeWidth="1.3"
              className="mq-float"
              style={{ animationDelay: `${i * 0.35}s` }}
            />
          ))}
        </g>
      )}

      {variant === 'hybrid' && (
        <g>
          {/* Dual overlapping Android/iOS & Flutter hybrid diamond */}
          <g className="mq-float-slow">
            <rect
              x="256"
              y="46"
              width="70"
              height="122"
              rx="14"
              stroke={strokeColor}
              strokeOpacity="0.48"
              strokeWidth="1.6"
              fill="#141418"
              fillOpacity="0.5"
            />
            <rect x="280" y="56" width="22" height="3.5" rx="2" fill={strokeColor} fillOpacity="0.35" />
          </g>
          {/* Flutter-inspired glowing diamond layers overlapping mobile */}
          <g className="mq-pulse">
            <path
              d="M340 44 L394 98 L368 124 L314 70 Z"
              fill={glowColor}
              fillOpacity="0.22"
              stroke={`url(#grad-${variant})`}
              strokeWidth="1.8"
            />
            <path
              d="M316 122 L346 92 L374 120 L344 150 Z"
              fill={strokeColor}
              fillOpacity="0.14"
              stroke={strokeColor}
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />
          </g>
          {/* Sync bridge line */}
          <line x1="292" y1="108" x2="346" y2="108" stroke={glowColor} strokeWidth="2" strokeDasharray="5 5" className="mq-dash-flow" />
        </g>
      )}

      {variant === 'shadowdom' && (
        <g>
          {/* Wireframe globe */}
          <circle cx="322" cy="112" r="78" stroke={`url(#grad-${variant})`} strokeWidth="1.6" />
          <ellipse cx="322" cy="112" rx="44" ry="78" stroke={strokeColor} strokeOpacity="0.28" strokeWidth="1.2" />
          <ellipse cx="322" cy="112" rx="18" ry="78" stroke={strokeColor} strokeOpacity="0.2" strokeWidth="1" />
          <line x1="244" y1="112" x2="400" y2="112" stroke={strokeColor} strokeOpacity="0.28" strokeWidth="1.2" />
          <path d="M254 78 Q322 96 390 78" stroke={strokeColor} strokeOpacity="0.24" strokeWidth="1.1" />
          <path d="M254 146 Q322 128 390 146" stroke={strokeColor} strokeOpacity="0.24" strokeWidth="1.1" />
          {/* Nested pulsing DOM node box */}
          <g className="mq-float-slow">
            <rect x="292" y="88" width="60" height="48" rx="10" stroke={glowColor} strokeOpacity="0.8" strokeWidth="1.6" fill="#141418" fillOpacity="0.5" />
            <rect
              x="304"
              y="100"
              width="36"
              height="24"
              rx="5"
              stroke={strokeColor}
              strokeOpacity="0.7"
              strokeWidth="1.3"
              strokeDasharray="4 4"
              className="mq-dash-flow"
            />
          </g>
        </g>
      )}

      {variant === 'perf' && (
        <g>
          {/* Streaming Hub & spoke Selenium Grid */}
          {[
            [248, 58],
            [386, 56],
            [236, 152],
            [394, 156],
            [322, 36],
          ].map(([x, y], i) => (
            <g key={`${x}-${y}`}>
              <line
                x1="322"
                y1="112"
                x2={x}
                y2={y}
                stroke={strokeColor}
                strokeOpacity="0.4"
                strokeWidth="1.5"
                strokeDasharray="5 5"
                className="mq-dash-flow"
              />
              <circle
                cx={x}
                cy={y}
                r="9"
                fill="#141418"
                stroke={strokeColor}
                strokeOpacity="0.6"
                strokeWidth="1.5"
                className="mq-pulse"
                style={{ animationDelay: `${i * 0.25}s` }}
              />
            </g>
          ))}
          <circle
            cx="322"
            cy="112"
            r="22"
            fill={glowColor}
            fillOpacity="0.22"
            stroke={`url(#grad-${variant})`}
            strokeWidth="2"
            className="mq-pulse"
          />
          {/* Shifting oscillograph load wave */}
          <path
            d="M196 186 Q226 164 256 182 T316 176 T376 164 T432 178"
            stroke={glowColor}
            strokeOpacity="0.7"
            strokeWidth="2.2"
            fill="none"
            className="mq-wave"
          />
        </g>
      )}

      {variant === 'terminal' && (
        <g>
          <g className="mq-float-slow">
            <rect
              x="212"
              y="34"
              width="188"
              height="136"
              rx="14"
              stroke={`url(#grad-${variant})`}
              strokeWidth="1.6"
              fill="#141418"
              fillOpacity="0.58"
            />
            <line x1="212" y1="58" x2="400" y2="58" stroke={strokeColor} strokeOpacity="0.24" />
            <circle cx="228" cy="46" r="3" fill={glowColor} fillOpacity="0.75" />
            <circle cx="240" cy="46" r="3" fill={strokeColor} fillOpacity="0.4" />
            <circle cx="252" cy="46" r="3" fill={strokeColor} fillOpacity="0.25" />
            {/* Prompt >_ with blinking cursor */}
            <path d="M234 86 l14 10 -14 10" stroke={strokeColor} strokeOpacity="0.8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <line
              x1="256"
              y1="106"
              x2="278"
              y2="106"
              stroke={glowColor}
              strokeWidth="2.8"
              strokeLinecap="round"
              className="mq-blink"
            />
            {/* Breathing terminal output bars */}
            <rect x="234" y="124" width="118" height="6" rx="3" fill={strokeColor} className="mq-bar" />
            <rect
              x="234"
              y="140"
              width="94"
              height="6"
              rx="3"
              fill={glowColor}
              className="mq-bar"
              style={{ animationDelay: '0.6s' }}
            />
            {/* Twinkling dot matrix */}
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2].map((c) => (
                <circle
                  key={`${r}-${c}`}
                  cx={348 + c * 14}
                  cy={82 + r * 14}
                  r="1.9"
                  fill={(r + c) % 3 === 0 ? glowColor : strokeColor}
                  className="mq-twinkle"
                  style={{ animationDelay: `${(r * 3 + c) * 0.18}s` }}
                />
              ))
            )}
          </g>
        </g>
      )}
    </svg>
  );
};
