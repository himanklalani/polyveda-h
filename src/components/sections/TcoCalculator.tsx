'use client';

import React, { useState, useEffect } from 'react';
import { animate } from 'framer-motion';
import styles from './TcoCalculator.module.css';

interface PricingTier {
  id: string;
  label: string;
  cardboardCost: number;
  polyvedaCost: number;
}

const pricingTiers: PricingTier[] = [
  { id: 'small', label: 'Small Box (3-Ply)', cardboardCost: 15, polyvedaCost: 120 },
  { id: 'medium', label: 'Medium Box (5-Ply)', cardboardCost: 45, polyvedaCost: 350 },
  { id: 'large', label: 'Large Box (7-Ply)', cardboardCost: 150, polyvedaCost: 900 },
];

const quantityPresets = [1, 100, 500, 1000];

function AnimatedNumber({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    const controls = animate(displayValue, value, {
      duration: 0.5,
      ease: [0.32, 0.72, 0, 1],
      onUpdate: (v) => setDisplayValue(v),
    });
    return controls.stop;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  if (decimals > 0) {
    return <>{displayValue.toFixed(decimals)}</>;
  }
  return <>{Math.round(displayValue).toLocaleString('en-IN')}</>;
}

export function TcoCalculator() {
  const [selectedTierId, setSelectedTierId] = useState<string>('medium');
  const [trips, setTrips] = useState<number>(50);
  const [quantity, setQuantity] = useState<number>(1);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const selectedTier = pricingTiers.find((t) => t.id === selectedTierId) || pricingTiers[1];

  // Cardboard is single-use, so every single trip requires buying a brand-new box
  const cardboardCostPerTrip = selectedTier.cardboardCost;

  // Polyveda is bought once and reused across all trips
  const polyvedaCostPerTrip = selectedTier.polyvedaCost / trips;

  const totalCardboardSpend = selectedTier.cardboardCost * trips * quantity;
  const totalPolyvedaSpend = selectedTier.polyvedaCost * quantity;
  const netSavings = totalCardboardSpend - totalPolyvedaSpend;
  const savingsPercent =
    totalCardboardSpend > 0 ? Math.max(0, Math.round((netSavings / totalCardboardSpend) * 100)) : 0;
  const breakEvenTrips = Math.ceil(selectedTier.polyvedaCost / selectedTier.cardboardCost);

  const maxSpend = Math.max(totalCardboardSpend, totalPolyvedaSpend, 1);
  const cardboardBarWidth = Math.round((totalCardboardSpend / maxSpend) * 100);
  const polyvedaBarWidth = Math.max(4, Math.round((totalPolyvedaSpend / maxSpend) * 100));

  return (
    <section className={styles.calculatorSection}>
      <div className={styles.container}>
        {/* Left Column: Typography */}
        <div className={styles.leftCol}>
          <span className={styles.eyebrow}>Cardboard vs. PP Cost Analysis</span>
          <h2 className={styles.heading}>Stop Repurchasing. Start Reusing.</h2>
          <p className={styles.description}>
            Cardboard seems cheap at ₹{selectedTier.cardboardCost} per box until you calculate buying it {trips} times.
            Polyveda PP corrugated boxes are engineered for 50+ return rotations, breaking even at Trip {breakEvenTrips}
            {netSavings > 0 ? ` and cutting your cost per trip by ${savingsPercent}%` : ''}.
          </p>

          {/* Technical Lifecycle Comparison Schematic */}
          <div className={styles.lifecycleSchematic}>
            <svg viewBox="0 0 360 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Cardboard Linear Disposal Trail (Red/Muted) */}
              <g opacity="0.65">
                <path d="M40 50 L65 65 L90 50 L65 35 Z" stroke="#EF4444" strokeWidth="1.4" strokeDasharray="3 2" />
                <path d="M40 50 L40 68 L65 83 L65 65 M90 50 L90 68 L65 83" stroke="#EF4444" strokeWidth="1.4" strokeDasharray="3 2" />
                <path d="M90 68 L125 90" stroke="#EF4444" strokeWidth="1.4" strokeDasharray="2 2" />
                <line x1="120" y1="85" x2="130" y2="95" stroke="#EF4444" strokeWidth="2" />
                <line x1="130" y1="85" x2="120" y2="95" stroke="#EF4444" strokeWidth="2" />
                <text x="35" y="105" fill="#EF4444" fontSize="10" fontFamily="var(--font-heading)" letterSpacing="1">1 TRIP: LANDFILL</text>
              </g>

              {/* Polyveda 50+ Loop Orbit (Cobalt #0047BB) */}
              <g>
                <ellipse cx="250" cy="58" rx="80" ry="38" stroke="#0047BB" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.4" />
                <path d="M170 58 C170 78 205 96 250 96 C295 96 330 78 330 58" stroke="#0047BB" strokeWidth="2" />
                <path d="M324 63 L330 58 L332 66" stroke="#0047BB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M225 50 L250 64 L275 50 L250 36 Z" stroke="#0047BB" strokeWidth="1.6" fill="rgba(255,255,255,0.85)" />
                <path d="M225 50 L225 66 L250 80 L250 64 M275 50 L275 66 L250 80" stroke="#0047BB" strokeWidth="1.6" />
                <line x1="238" y1="58" x2="238" y2="74" stroke="#0047BB" strokeWidth="1.1" opacity="0.5" />
                <line x1="262" y1="58" x2="262" y2="74" stroke="#0047BB" strokeWidth="1.1" opacity="0.5" />
                <text x="212" y="105" fill="#0047BB" fontSize="10" fontWeight="600" fontFamily="var(--font-heading)" letterSpacing="1">50+ TRIPS REUSE</text>
              </g>
            </svg>
          </div>
        </div>

        {/* Right Column: Double-Bezel Interactive Widget */}
        <div className={styles.rightCol}>
          <div className={styles.calculatorCard}>
            {/* Widget Header */}
            <div className={styles.widgetHeader}>
              <span className={styles.widgetTitle}>Cardboard vs. PP Cost Calculator</span>
              <span className={styles.breakEvenBadge}>
                Breaks even at Trip {breakEvenTrips}
              </span>
            </div>

            {/* Controls */}
            <div className={styles.inputGroup}>
              <div className={styles.labelRow}>
                <span className={styles.label}>Box Type / Size</span>
              </div>
              <div className={styles.customSelectWrapper}>
                <button
                  type="button"
                  className={`${styles.selectInput} ${isDropdownOpen ? styles.selectInputActive : ''}`}
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  onBlur={() => setTimeout(() => setIsDropdownOpen(false), 150)}
                >
                  <span style={{ textAlign: 'left' }}>{selectedTier.label}</span>
                  <svg className={`${styles.selectArrow} ${isDropdownOpen ? styles.arrowOpen : ''}`} width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                <div className={`${styles.dropdownOptions} ${isDropdownOpen ? styles.dropdownOpen : ''}`}>
                  {pricingTiers.map((tier) => (
                    <div
                      key={tier.id}
                      className={`${styles.dropdownOption} ${tier.id === selectedTierId ? styles.dropdownOptionSelected : ''}`}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        setSelectedTierId(tier.id);
                        setIsDropdownOpen(false);
                      }}
                    >
                      {tier.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.inputGroup}>
              <div className={styles.labelRow}>
                <span className={styles.label}>Number of Trips</span>
                <span className={styles.valueDisplay}>{trips} Trips</span>
              </div>
              <input
                type="range"
                min="5"
                max="100"
                step="5"
                value={trips}
                onChange={(e) => setTrips(parseInt(e.target.value, 10))}
                className={styles.rangeInput}
                aria-label="Number of Trips"
              />
            </div>

            <div className={styles.inputGroup}>
              <div className={styles.labelRow}>
                <span className={styles.label}>Fleet Quantity</span>
                <span className={styles.qtyHint}>{quantity === 1 ? 'Per single unit' : `${quantity.toLocaleString('en-IN')} boxes`}</span>
              </div>
              <div className={styles.qtyPresets}>
                {quantityPresets.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className={`${styles.qtyBtn} ${quantity === preset ? styles.qtyBtnActive : ''}`}
                    onClick={() => setQuantity(preset)}
                  >
                    {preset === 1 ? '1 Box' : `${preset.toLocaleString('en-IN')}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Visual Cost Comparison Bars */}
            <div className={styles.comparisonBars}>
              <div className={styles.barRow}>
                <div className={styles.barMeta}>
                  <span>Cardboard Total</span>
                  <span>₹{totalCardboardSpend.toLocaleString('en-IN')}</span>
                </div>
                <div className={styles.barTrack}>
                  <div className={styles.barFillCardboard} style={{ width: `${cardboardBarWidth}%` }} />
                </div>
              </div>
              <div className={styles.barRow}>
                <div className={styles.barMeta}>
                  <span>Polyveda PP Total</span>
                  <span>₹{totalPolyvedaSpend.toLocaleString('en-IN')}</span>
                </div>
                <div className={styles.barTrack}>
                  <div className={styles.barFillPolyveda} style={{ width: `${polyvedaBarWidth}%` }} />
                </div>
              </div>
            </div>

            {/* Results Grid */}
            <div className={styles.resultsGrid}>
              <div className={`${styles.resultCard} ${styles.cardboardResult}`}>
                <span className={styles.resultLabel}>Cardboard (Single-Use)</span>
                <div className={styles.priceRow}>
                  <span className={styles.resultPrice}>
                    ₹<AnimatedNumber value={cardboardCostPerTrip} />
                  </span>
                  <span className={styles.perTripUnit}>/ trip</span>
                </div>
                <span className={styles.resultSubtext}>
                  ₹{totalCardboardSpend.toLocaleString('en-IN')} across {trips} trips
                </span>
              </div>

              <div className={`${styles.resultCard} ${styles.polyvedaResult}`}>
                <span className={styles.resultLabel}>Polyveda PP (Reusable)</span>
                <div className={styles.priceRow}>
                  <span className={styles.resultPrice}>
                    ₹<AnimatedNumber value={polyvedaCostPerTrip} decimals={1} />
                  </span>
                  <span className={styles.perTripUnit}>/ trip</span>
                </div>
                <span className={styles.resultSubtext}>
                  ₹{totalPolyvedaSpend.toLocaleString('en-IN')} one-time investment
                </span>
                {netSavings > 0 ? (
                  <div className={styles.savingsPill}>
                    Save ₹{netSavings.toLocaleString('en-IN')} · {savingsPercent}% off
                  </div>
                ) : (
                  <div className={styles.savingsPillNeutral}>
                    Breaks even at Trip {breakEvenTrips}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
