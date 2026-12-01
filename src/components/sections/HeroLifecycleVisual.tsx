'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Hero.module.css';

interface StageVisualProps {
  stageIndex: number;
  reduceMotion: boolean;
}

export function HeroLifecycleVisual({ stageIndex, reduceMotion }: StageVisualProps) {
  return (
    <div className={styles.svgViewport}>
      <AnimatePresence mode="wait">
        {stageIndex === 0 && (
          <motion.svg
            key="stage-extrude"
            viewBox="0 0 560 360"
            fill="none"
            className={styles.stageSvg}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Twin-wall PP corrugated extrusion cross-section"
          >
            <defs>
              <linearGradient id="ppSheetGrad" x1="60" y1="110" x2="500" y2="250" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#0066FA" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.12" />
              </linearGradient>
              <linearGradient id="beamSapphire" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0066FA" stopOpacity="0" />
                <stop offset="50%" stopColor="#60A5FA" stopOpacity="1" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="0.9" />
              </linearGradient>
            </defs>

            {/* Isometric Twin-Wall Sheet Stack */}
            <polygon
              points="70,185 280,105 490,185 280,265"
              fill="url(#ppSheetGrad)"
              stroke="#60A5FA"
              strokeWidth="1.6"
            />
            <polygon
              points="70,210 280,290 490,210 490,185 280,265 70,185"
              fill="rgba(0, 102, 250, 0.22)"
              stroke="#3B82F6"
              strokeWidth="1.4"
            />

            {/* Internal Corrugated Flutes (twin-wall ribs) */}
            {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => {
              const t = (idx + 1) / 9;
              const x1 = 70 + (280 - 70) * t;
              const y1 = 185 + (265 - 185) * t;
              const x2 = 280 + (490 - 280) * t;
              const y2 = 105 + (185 - 105) * t;
              return (
                <g key={idx}>
                  <line x1={x1} y1={y1} x2={x1} y2={y1 + 25} stroke="#93C5FD" strokeWidth="1.5" strokeOpacity="0.8" />
                  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(147, 197, 253, 0.28)" strokeWidth="1" strokeDasharray="4 4" />
                </g>
              );
            })}

            {/* Living Heat / Flow Conduit Stream across flute channels */}
            <motion.path
              d="M 105 195 L 315 115 M 145 212 L 355 132 M 185 228 L 395 148 M 225 244 L 435 164"
              stroke="url(#beamSapphire)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray="42 220"
              animate={reduceMotion ? undefined : { strokeDashoffset: [262, 0] }}
              transition={{ duration: 3.1, repeat: Infinity, ease: 'linear' }}
            />

            {/* Hydrophobic Rain Deflection Ripples */}
            <motion.g
              animate={reduceMotion ? undefined : { y: [0, -5, 0], opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 3.7, repeat: Infinity, ease: 'easeInOut' }}
            >
              <circle cx="240" cy="148" r="5" fill="#38BDF8" fillOpacity="0.85" />
              <circle cx="240" cy="148" r="13" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.2" />
              <circle cx="318" cy="176" r="4" fill="#10B981" fillOpacity="0.85" />
              <circle cx="318" cy="176" r="11" stroke="#10B981" strokeOpacity="0.45" strokeWidth="1.2" />
            </motion.g>

            {/* Dimensional Callouts */}
            <g className={styles.svgLabelGroup}>
              <line x1="490" y1="185" x2="522" y2="185" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
              <line x1="490" y1="210" x2="522" y2="210" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
              <line x1="514" y1="185" x2="514" y2="210" stroke="#10B981" strokeWidth="1.5" />
              <text x="415" y="132" fill="#E2E8F0" fontSize="12" fontWeight="600">2mm – 20mm PP Wall</text>
              <text x="415" y="148" fill="#60A5FA" fontSize="11">Category 5 Twin-Wall</text>
              <text x="415" y="254" fill="#10B981" fontSize="11" fontWeight="600">0% Water Uptake</text>
            </g>
          </motion.svg>
        )}

        {stageIndex === 1 && (
          <motion.svg
            key="stage-fabricate"
            viewBox="0 0 560 360"
            fill="none"
            className={styles.stageSvg}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            aria-label="CNC die-cut and ultrasonic weld path schematic"
          >
            {/* Flat Die-Cut Crease Guide (faint outer flaps) */}
            <rect x="96" y="74" width="368" height="212" rx="8" stroke="rgba(148, 163, 184, 0.28)" strokeWidth="1.2" strokeDasharray="6 6" />
            <path d="M 168 74 V 286 M 392 74 V 286 M 96 130 H 464 M 96 230 H 464" stroke="rgba(148, 163, 184, 0.25)" strokeDasharray="4 5" />

            {/* Core Folded Cavity Grid (CNC Cut Part Nest) */}
            <rect
              x="168"
              y="130"
              width="224"
              height="100"
              rx="6"
              fill="rgba(0, 102, 250, 0.16)"
              stroke="#60A5FA"
              strokeWidth="1.8"
            />
            {[0, 1, 2, 3].map((col) => (
              <rect
                key={col}
                x={182 + col * 52}
                y={144}
                width="40"
                height="72"
                rx="4"
                fill="rgba(255, 255, 255, 0.05)"
                stroke="#38BDF8"
                strokeWidth="1.3"
              />
            ))}

            {/* Animated Ultrasonic Seam Weld Trace */}
            <motion.rect
              x="168"
              y="130"
              width="224"
              height="100"
              rx="6"
              stroke="#10B981"
              strokeWidth="2.8"
              strokeDasharray="90 558"
              animate={reduceMotion ? undefined : { strokeDashoffset: [648, 0] }}
              transition={{ duration: 4.3, repeat: Infinity, ease: 'linear' }}
            />

            {/* Corner Reticle Precision Markers */}
            <circle cx="168" cy="130" r="5" fill="#10B981" />
            <circle cx="392" cy="130" r="5" fill="#10B981" />
            <circle cx="168" cy="230" r="5" fill="#10B981" />
            <circle cx="392" cy="230" r="5" fill="#10B981" />

            <text x="168" y="60" fill="#E2E8F0" fontSize="12" fontWeight="600">CNC Precision Cavities (±0.5mm)</text>
            <text x="168" y="314" fill="#10B981" fontSize="11.5" fontWeight="600">Ultrasonic Edge Seal · Zero Paper Dust</text>
          </motion.svg>
        )}

        {stageIndex === 2 && (
          <motion.svg
            key="stage-circulate"
            viewBox="0 0 560 360"
            fill="none"
            className={styles.stageSvg}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            aria-label="50+ cycle closed-loop industrial transit flow"
          >
            {/* Closed-Loop Elliptical Supply Chain Track */}
            <ellipse
              cx="280"
              cy="180"
              rx="190"
              ry="96"
              stroke="rgba(148, 163, 184, 0.26)"
              strokeWidth="1.6"
              strokeDasharray="6 6"
            />

            {/* Traveling Transit Pulse Ring */}
            <motion.ellipse
              cx="280"
              cy="180"
              rx="190"
              ry="96"
              stroke="#0066FA"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="110 810"
              animate={reduceMotion ? undefined : { strokeDashoffset: [920, 0] }}
              transition={{ duration: 5.9, repeat: Infinity, ease: 'linear' }}
            />
            <motion.ellipse
              cx="280"
              cy="180"
              rx="190"
              ry="96"
              stroke="#10B981"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="70 850"
              animate={reduceMotion ? undefined : { strokeDashoffset: [460, -460] }}
              transition={{ duration: 5.9, repeat: Infinity, ease: 'linear' }}
            />

            {/* Center PP Crate Payload Isometric Node */}
            <g>
              <polygon points="280,124 338,150 280,176 222,150" fill="rgba(0, 102, 250, 0.4)" stroke="#60A5FA" strokeWidth="1.6" />
              <polygon points="222,150 280,176 280,226 222,200" fill="rgba(0, 102, 250, 0.25)" stroke="#3B82F6" strokeWidth="1.6" />
              <polygon points="338,150 280,176 280,226 338,200" fill="rgba(56, 189, 248, 0.16)" stroke="#60A5FA" strokeWidth="1.6" />
            </g>

            {/* 3 Loop Stations */}
            <g>
              <circle cx="90" cy="180" r="8" fill="#0D1117" stroke="#60A5FA" strokeWidth="2.5" />
              <text x="58" y="212" fill="#E2E8F0" fontSize="11.5" fontWeight="600">Vendor Line</text>

              <circle cx="280" cy="84" r="8" fill="#0D1117" stroke="#10B981" strokeWidth="2.5" />
              <text x="234" y="64" fill="#10B981" fontSize="12" fontWeight="700">50+ Reuse Cycles</text>

              <circle cx="470" cy="180" r="8" fill="#0D1117" stroke="#60A5FA" strokeWidth="2.5" />
              <text x="434" y="212" fill="#E2E8F0" fontSize="11.5" fontWeight="600">OEM Assembly</text>

              <circle cx="280" cy="276" r="8" fill="#0D1117" stroke="#38BDF8" strokeWidth="2.5" />
              <text x="215" y="308" fill="#94A3B8" fontSize="11">ESD Option: 10⁴–10⁸ Ω · -20°C to +80°C</text>
            </g>
          </motion.svg>
        )}

        {stageIndex === 3 && (
          <motion.svg
            key="stage-recycle"
            viewBox="0 0 560 360"
            fill="none"
            className={styles.stageSvg}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Fold-flat 1:4 return stack and Category 5 PP closed-loop recycling"
          >
            {/* Expanded Wireframe Crate Ghost (4x Height) */}
            <rect
              x="120"
              y="76"
              width="140"
              height="156"
              rx="6"
              stroke="rgba(148, 163, 184, 0.35)"
              strokeWidth="1.4"
              strokeDasharray="5 5"
            />

            {/* Animated Compression Arrow */}
            <motion.path
              d="M 190 92 V 172 M 176 158 L 190 172 L 204 158"
              stroke="#10B981"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
              transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Fold-Flat 1:4 Stack at Base */}
            {[0, 1, 2, 3].map((stack) => (
              <rect
                key={stack}
                x="116"
                y={184 + stack * 12}
                width="148"
                height="9"
                rx="3"
                fill="rgba(0, 102, 250, 0.3)"
                stroke="#60A5FA"
                strokeWidth="1.4"
              />
            ))}

            {/* Right: Circular Category 5 Regrind Orbit */}
            <path
              d="M 330 180 C 330 124, 450 124, 450 180 C 450 236, 330 236, 330 180 Z"
              stroke="rgba(16, 185, 129, 0.3)"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <motion.path
              d="M 330 180 C 330 124, 450 124, 450 180 C 450 236, 330 236, 330 180 Z"
              stroke="#10B981"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="76 320"
              animate={reduceMotion ? undefined : { strokeDashoffset: [396, 0] }}
              transition={{ duration: 4.1, repeat: Infinity, ease: 'linear' }}
            />
            <text x="364" y="176" fill="#FFFFFF" fontSize="18" fontWeight="700">Cat 5</text>
            <text x="358" y="196" fill="#10B981" fontSize="11" fontWeight="600">100% PP</text>

            {/* Bottom Summary Readout */}
            <text x="116" y="264" fill="#E2E8F0" fontSize="12" fontWeight="600">1:4 Fold-Flat Return Stack</text>
            <text x="116" y="282" fill="#94A3B8" fontSize="11">Up to 80% empty freight saved</text>
            <text x="318" y="264" fill="#10B981" fontSize="12" fontWeight="600">Regrind -&gt; New Sheets</text>
            <text x="318" y="282" fill="#94A3B8" fontSize="11">Zero landfill or incineration</text>
          </motion.svg>
        )}
      </AnimatePresence>
    </div>
  );
}
