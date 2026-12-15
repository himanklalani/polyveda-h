'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { animate } from 'framer-motion';
import styles from './TcoCalculator.module.css';

interface PricingTier {
  id: 'small' | 'medium' | 'large';
  label: string;
  dimensions: string;
  wallSpec: string;
  cardboardCost: number;
  polyvedaCost: number;
  cardboardWeightKg: number;
  ppWeightKg: number;
}

const pricingTiers: PricingTier[] = [
  {
    id: 'small',
    label: 'Small Box',
    dimensions: '300 × 200 × 150 mm',
    wallSpec: '3mm Twin-Wall PP',
    cardboardCost: 15,
    polyvedaCost: 120,
    cardboardWeightKg: 0.25,
    ppWeightKg: 0.28,
  },
  {
    id: 'medium',
    label: 'Medium Box',
    dimensions: '450 × 350 × 250 mm',
    wallSpec: '5mm Twin-Wall PP',
    cardboardCost: 45,
    polyvedaCost: 350,
    cardboardWeightKg: 0.75,
    ppWeightKg: 0.85,
  },
  {
    id: 'large',
    label: 'Large Crate',
    dimensions: '600 × 400 × 350 mm',
    wallSpec: '8mm Heavy-Duty PP',
    cardboardCost: 150,
    polyvedaCost: 900,
    cardboardWeightKg: 1.6,
    ppWeightKg: 1.8,
  },
];

const quantityPresets = [50, 100, 500, 1000];

/**
 * Renders an isometric CAD-style illustration scaled and detailed for the selected PP box tier.
 */
function BoxSizeIllustration({ tierId }: { tierId: PricingTier['id'] }) {
  if (tierId === 'small') {
    return (
      <svg viewBox="0 0 88 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        {/* CAD footprint reference */}
        <path d="M18 46 L44 58 L70 46" stroke="rgba(3, 44, 119, 0.16)" strokeWidth="1" strokeDasharray="2 2" />
        {/* Small compact box */}
        <g>
          <path d="M29 31 L44 23 L59 31 L44 39 Z" fill="#DBEAFE" stroke="#0066FA" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M29 31 L29 44 L44 52 L44 39 Z" fill="#EFF6FF" stroke="#0066FA" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M59 31 L59 44 L44 52 L44 39 Z" fill="#BFDBFE" stroke="#0066FA" strokeWidth="1.4" strokeLinejoin="round" />
          {/* 3-ply edge rib */}
          <path d="M36.5 27 L51.5 35" stroke="#0066FA" strokeWidth="1" strokeOpacity="0.45" />
          <line x1="34" y1="38" x2="39" y2="41" stroke="#0066FA" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.65" />
        </g>
      </svg>
    );
  }

  if (tierId === 'medium') {
    return (
      <svg viewBox="0 0 88 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M14 48 L44 61 L74 48" stroke="rgba(3, 44, 119, 0.16)" strokeWidth="1" strokeDasharray="2 2" />
        <g>
          <path d="M22 24 L44 13 L66 24 L44 35 Z" fill="#DBEAFE" stroke="#0066FA" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M22 24 L22 44 L44 55 L44 35 Z" fill="#EFF6FF" stroke="#0066FA" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M66 24 L66 44 L44 55 L44 35 Z" fill="#BFDBFE" stroke="#0066FA" strokeWidth="1.5" strokeLinejoin="round" />
          {/* Twin-wall top seam & handle slot */}
          <path d="M33 18.5 L55 29.5" stroke="#0066FA" strokeWidth="1.1" strokeOpacity="0.5" />
          <path d="M29 33 L37 37" stroke="#111317" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.65" />
          <path d="M51 37 L59 33" stroke="#111317" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.65" />
          {/* Subtle flute lines */}
          <line x1="22" y1="30" x2="44" y2="41" stroke="#0066FA" strokeWidth="0.9" strokeOpacity="0.25" />
          <line x1="66" y1="30" x2="44" y2="41" stroke="#0066FA" strokeWidth="0.9" strokeOpacity="0.25" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 88 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M10 49 L44 62 L78 49" stroke="rgba(17, 19, 23, 0.16)" strokeWidth="1" strokeDasharray="2 2" />
      <g>
        <path d="M15 19 L44 6 L73 19 L44 32 Z" fill="#DBEAFE" stroke="#0066FA" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M15 19 L15 45 L44 58 L44 32 Z" fill="#EFF6FF" stroke="#0066FA" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M73 19 L73 45 L44 58 L44 32 Z" fill="#BFDBFE" stroke="#0066FA" strokeWidth="1.6" strokeLinejoin="round" />
        {/* Reinforced corner collars & 7-ply ribs */}
        <path d="M15 40 L44 53 L73 40" stroke="#111317" strokeWidth="1.4" strokeOpacity="0.55" />
        <path d="M29.5 12.5 L58.5 25.5" stroke="#0066FA" strokeWidth="1.2" strokeOpacity="0.5" />
        <path d="M24 29 L35 34" stroke="#111317" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.7" />
        <path d="M53 34 L64 29" stroke="#111317" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.7" />
        <line x1="15" y1="26" x2="44" y2="39" stroke="#0066FA" strokeWidth="1" strokeOpacity="0.3" />
        <line x1="73" y1="26" x2="44" y2="39" stroke="#0066FA" strokeWidth="1" strokeOpacity="0.3" />
      </g>
    </svg>
  );
}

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
  const [selectedTierId, setSelectedTierId] = useState<PricingTier['id']>('medium');
  const [trips, setTrips] = useState<number>(50);
  const [quantity, setQuantity] = useState<number>(50);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState<'cost' | 'eco'>('cost');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isDropdownOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isDropdownOpen]);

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

  const maxSpend = Math.max(totalCardboardSpend, totalPolyvedaSpend, 1);
  const cardboardBarWidth = Math.round((totalCardboardSpend / maxSpend) * 100);
  const polyvedaBarWidth = Math.max(4, Math.round((totalPolyvedaSpend / maxSpend) * 100));

  // Environmental impact calculations (comparing repeat cardboard vs reusable PP fleet)
  const totalCardboardKg = selectedTier.cardboardWeightKg * trips * quantity;
  const totalPpKg = selectedTier.ppWeightKg * quantity;
  const wasteAvoidedKg = Math.round(totalCardboardKg);
  const massReductionPercent =
    totalCardboardKg > 0 ? Math.max(0, Math.round(((totalCardboardKg - totalPpKg) / totalCardboardKg) * 100)) : 0;
  const co2SavedKg = Math.max(0, Math.round(totalCardboardKg * 1.15 - totalPpKg * 2.4));
  const treesPreserved = Math.max(1, Math.round(totalCardboardKg / 85));
  const waterSavedLiters = Math.max(0, Math.round(totalCardboardKg * 15 - totalPpKg * 1.5));

  // SVG cumulative impact chart geometry (x: 10..410, y: 14..76)
  const chartX0 = 10;
  const chartX1 = 410;
  const chartYTop = 14;
  const chartYBase = 76;
  const chartH = chartYBase - chartYTop;
  const cardboardStartY = Number((chartYBase - (1 / trips) * chartH).toFixed(1));
  const ppLineY = Number(
    Math.min(chartYBase - 3, chartYBase - (totalPpKg / Math.max(totalCardboardKg, 1)) * chartH).toFixed(1)
  );
  const crossTrips = selectedTier.ppWeightKg / selectedTier.cardboardWeightKg;
  const crossFraction = Math.min(1, Math.max(0, (crossTrips - 1) / Math.max(trips - 1, 1)));
  const crossX = Number((chartX0 + crossFraction * (chartX1 - chartX0)).toFixed(1));
  const midTrips = Math.round(trips / 2);

  const handleWidgetPointerMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }, []);

  return (
    <section id="roi-calculator" className={styles.calculatorSection}>
      <div className={styles.container}>
        {/* Left Column: Typography */}
        <div className={styles.leftCol}>
          <h2 className={styles.heading}>Stop Repurchasing. Start Reusing.</h2>
          <p className={styles.description}>
            Cardboard costs ₹{selectedTier.cardboardCost} per dispatch (₹
            {totalCardboardSpend.toLocaleString('en-IN')} over {trips} trips across{' '}
            {quantity.toLocaleString('en-IN')} boxes). Polyveda PP drops per-trip cost to ₹
            {polyvedaCostPerTrip.toFixed(1)}, saving {savingsPercent}%.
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

              {/* Polyveda 50+ Loop Orbit (Cobalt #0066FA) */}
              <g>
                <ellipse cx="250" cy="58" rx="80" ry="38" stroke="#0066FA" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.25" />
                <ellipse
                  cx="250"
                  cy="58"
                  rx="80"
                  ry="38"
                  stroke="#0066FA"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeDasharray="44 338"
                  className={styles.orbitDashFlow}
                />
                <path d="M170 58 C170 78 205 96 250 96 C295 96 330 78 330 58" stroke="#0066FA" strokeWidth="2" />
                <path d="M324 63 L330 58 L332 66" stroke="#0066FA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <g className={styles.boxFloat}>
                  <path d="M225 50 L250 64 L275 50 L250 36 Z" stroke="#0066FA" strokeWidth="1.6" fill="rgba(255,255,255,0.9)" />
                  <path d="M225 50 L225 66 L250 80 L250 64 M275 50 L275 66 L250 80" stroke="#0066FA" strokeWidth="1.6" />
                  <line x1="238" y1="58" x2="238" y2="74" stroke="#0066FA" strokeWidth="1.1" opacity="0.5" />
                  <line x1="262" y1="58" x2="262" y2="74" stroke="#0066FA" strokeWidth="1.1" opacity="0.5" />
                </g>
                <text x="212" y="105" fill="#0066FA" fontSize="10" fontWeight="600" fontFamily="var(--font-heading)" letterSpacing="1">50+ TRIPS REUSE</text>
              </g>
            </svg>
          </div>
        </div>

        {/* Right Column: Double-Bezel Interactive Widget */}
        <div className={styles.rightCol}>
          <div className={styles.calculatorCard} onMouseMove={handleWidgetPointerMove}>
            {/* Widget Header */}
            <div className={styles.widgetHeader}>
              <span className={styles.widgetTitle}>Cardboard vs. PP Cost Calculator</span>
              <span className={styles.breakEvenBadge}>
                {savingsPercent}% Lower Total Cost
              </span>
            </div>

            {/* Controls */}
            <div className={`${styles.inputGroup} ${styles.dropdownGroup}`}>
              <div className={styles.labelRow}>
                <span className={styles.label}>Box Type / Size</span>
                <span className={styles.qtyHint}>{selectedTier.wallSpec}</span>
              </div>

              <div className={styles.boxSelectorRow}>
                <div className={styles.boxIllustrationCard}>
                  <BoxSizeIllustration tierId={selectedTier.id} />
                  <span className={styles.boxDimensionsText}>{selectedTier.dimensions}</span>
                </div>

                <div className={styles.customSelectWrapper} ref={dropdownRef}>
                  <button
                    type="button"
                    className={`${styles.selectInput} ${isDropdownOpen ? styles.selectInputActive : ''}`}
                    onClick={() => setIsDropdownOpen((prev) => !prev)}
                    onKeyDown={(e) => {
                      const idx = pricingTiers.findIndex((t) => t.id === selectedTierId);
                      if (e.key === 'Escape') {
                        setIsDropdownOpen(false);
                      } else if (e.key === 'ArrowDown') {
                        e.preventDefault();
                        const next = pricingTiers[(idx + 1) % pricingTiers.length];
                        setSelectedTierId(next.id);
                      } else if (e.key === 'ArrowUp') {
                        e.preventDefault();
                        const prev = pricingTiers[(idx - 1 + pricingTiers.length) % pricingTiers.length];
                        setSelectedTierId(prev.id);
                      }
                    }}
                    aria-expanded={isDropdownOpen}
                    aria-haspopup="listbox"
                    aria-controls="tco-box-listbox"
                  >
                    <span style={{ textAlign: 'left' }}>{selectedTier.label}</span>
                    <svg className={`${styles.selectArrow} ${isDropdownOpen ? styles.arrowOpen : ''}`} width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>

                  <div
                    id="tco-box-listbox"
                    role="listbox"
                    aria-label="Box Type / Size"
                    className={`${styles.dropdownOptions} ${isDropdownOpen ? styles.dropdownOpen : ''}`}
                  >
                    {pricingTiers.map((tier) => (
                      <button
                        type="button"
                        role="option"
                        aria-selected={tier.id === selectedTierId}
                        key={tier.id}
                        className={`${styles.dropdownOption} ${tier.id === selectedTierId ? styles.dropdownOptionSelected : ''}`}
                        onClick={() => {
                          setSelectedTierId(tier.id);
                          setIsDropdownOpen(false);
                        }}
                      >
                        <span>{tier.label}</span>
                        <span className={styles.optionDimensions}>{tier.dimensions}</span>
                      </button>
                    ))}
                  </div>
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
                min="10"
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
                <span className={styles.qtyHint}>{quantity.toLocaleString('en-IN')} boxes</span>
              </div>
              <div className={styles.qtyPresets}>
                {quantityPresets.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className={`${styles.qtyBtn} ${quantity === preset ? styles.qtyBtnActive : ''}`}
                    onClick={() => setQuantity(preset)}
                  >
                    {preset.toLocaleString('en-IN')}
                    <span className={styles.qtySuffix}> Boxes</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile-Only Segmented Output Switcher */}
            <div className={styles.mobileCalcTabs} role="tablist" aria-label="Calculator output view">
              <button
                type="button"
                role="tab"
                aria-selected={mobileTab === 'cost'}
                className={`${styles.mobileTabBtn} ${mobileTab === 'cost' ? styles.mobileTabBtnActive : ''}`}
                onClick={() => setMobileTab('cost')}
              >
                Cost Breakdown
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mobileTab === 'eco'}
                className={`${styles.mobileTabBtn} ${mobileTab === 'eco' ? styles.mobileTabBtnActive : ''}`}
                onClick={() => setMobileTab('eco')}
              >
                Eco Impact
              </button>
            </div>

            {/* Visual Cost Comparison Bars + Results */}
            <div className={styles.costGroup} data-mobile-hidden={mobileTab !== 'cost' ? 'true' : undefined}>
              <div className={styles.comparisonBars}>
                <div className={styles.barRow}>
                  <div className={styles.barMeta}>
                    <span>Cardboard Repeat Spend</span>
                    <span>₹{totalCardboardSpend.toLocaleString('en-IN')}</span>
                  </div>
                  <div className={styles.barTrack}>
                    <div className={styles.barFillCardboard} style={{ width: `${cardboardBarWidth}%` }} />
                  </div>
                </div>
                <div className={styles.barRow}>
                  <div className={styles.barMeta}>
                    <span>Polyveda PP One-Time Fleet</span>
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
                  <div className={styles.savingsPill}>
                    You Save ₹{netSavings.toLocaleString('en-IN')} · {savingsPercent}% Cheaper
                  </div>
                </div>
              </div>

              <div className={styles.mobileFullSavingsPill}>
                You Save ₹{netSavings.toLocaleString('en-IN')} · {savingsPercent}% Cheaper
              </div>
            </div>

            {/* Environmental Preservation Chart */}
            <div className={styles.envImpactCard} data-mobile-hidden={mobileTab !== 'eco' ? 'true' : undefined}>
              <div className={styles.envHeader}>
                <span className={styles.envTitle}>Environmental Preservation Impact</span>
                <span className={styles.envBadge}>{massReductionPercent}% Less Material</span>
              </div>

              <div className={styles.envLegend} aria-hidden="true">
                <span className={styles.legendItem}>
                  <span className={styles.legendSwatchCardboard} />
                  Cardboard Waste
                </span>
                <span className={styles.legendItem}>
                  <span className={styles.legendSwatchPolyveda} />
                  Polyveda PP Fleet
                </span>
                <span className={styles.legendItem}>
                  <span className={styles.legendSwatchSaved} />
                  Preserved Footprint
                </span>
              </div>

              <div className={styles.envChartWrap}>
                <svg
                  viewBox="0 0 420 96"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label={`Cumulative packaging waste comparison across ${trips} trips: Cardboard creates ${wasteAvoidedKg.toLocaleString('en-IN')} kg of single-use waste while reusable Polyveda PP prevents ${co2SavedKg.toLocaleString('en-IN')} kg of CO2 emissions and preserves ${treesPreserved} trees.`}
                >
                  {/* Reference Grid Lines */}
                  <line x1={chartX0} y1={chartYTop} x2={chartX1} y2={chartYTop} stroke="rgba(3, 44, 119, 0.08)" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1={chartX0} y1={(chartYTop + chartYBase) / 2} x2={chartX1} y2={(chartYTop + chartYBase) / 2} stroke="rgba(3, 44, 119, 0.08)" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1={chartX0} y1={chartYBase} x2={chartX1} y2={chartYBase} stroke="rgba(3, 44, 119, 0.14)" strokeWidth="1" />

                  {/* Shaded Preserved Area between Cardboard Trajectory and Polyveda Baseline */}
                  <polygon
                    points={`${crossX},${ppLineY} ${chartX1},${chartYTop} ${chartX1},${ppLineY}`}
                    fill="rgba(16, 185, 129, 0.14)"
                  />

                  {/* Rising Cardboard Waste Line */}
                  <line
                    x1={chartX0}
                    y1={cardboardStartY}
                    x2={chartX1}
                    y2={chartYTop}
                    stroke="#EF4444"
                    strokeWidth="2"
                    strokeDasharray="4 3"
                  />

                  {/* Flat Polyveda Reusable PP Fleet Line */}
                  <line
                    x1={chartX0}
                    y1={ppLineY}
                    x2={chartX1}
                    y2={ppLineY}
                    stroke="#059669"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />

                  {/* End Nodes with Live Emerald Sonar Ring */}
                  <circle cx={chartX1} cy={chartYTop} r="3.5" fill="#EF4444" />
                  <circle cx={chartX1} cy={ppLineY} r="3.5" fill="#059669" />
                  <circle cx={chartX1} cy={ppLineY} r="3.5" stroke="#10B981" strokeWidth="1.5" className={styles.chartSonarRing} />

                  {/* Callout Inside Preserved Zone */}
                  <text
                    x="398"
                    y="48"
                    textAnchor="end"
                    fill="#065F46"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="var(--font-heading)"
                  >
                    −{wasteAvoidedKg.toLocaleString('en-IN')} KG SINGLE-USE WASTE
                  </text>

                  {/* Trip Axis Labels */}
                  <text x={chartX0} y="90" fill="#475569" fontSize="9.5" fontWeight="600" fontFamily="var(--font-base)">
                    Trip 1
                  </text>
                  <text x="210" y="90" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="600" fontFamily="var(--font-base)">
                    Trip {midTrips}
                  </text>
                  <text x={chartX1} y="90" textAnchor="end" fill="#111317" fontSize="9.5" fontWeight="700" fontFamily="var(--font-base)">
                    Trip {trips}
                  </text>
                </svg>
              </div>

              <div className={styles.envMetricsGrid}>
                <div className={styles.envMetric}>
                  <span className={styles.envMetricValue}>
                    <AnimatedNumber value={wasteAvoidedKg} /> kg
                  </span>
                  <span className={styles.envMetricLabel}>Waste Diverted</span>
                </div>
                <div className={styles.envMetric}>
                  <span className={styles.envMetricValue}>
                    <AnimatedNumber value={co2SavedKg} /> kg
                  </span>
                  <span className={styles.envMetricLabel}>CO₂ Saved</span>
                </div>
                <div className={styles.envMetric}>
                  <span className={styles.envMetricValue}>
                    <AnimatedNumber value={treesPreserved} />
                  </span>
                  <span className={styles.envMetricLabel}>Trees Preserved</span>
                </div>
              </div>

              <p className={styles.envFootnote}>
                Plus {waterSavedLiters.toLocaleString('en-IN')} L pulping water conserved with 100% recyclable PP boxes.
              </p>
            </div>

            <Link
              href={`/contact?product=${selectedTier.id === 'large' ? 'pp-trunks-crates' : 'pp-corrugated-boxes'}`}
              className={styles.calcQuoteBtn}
            >
              Get a Quote for {quantity.toLocaleString('en-IN')} {selectedTier.label === 'Large Crate' ? 'Crates' : 'Boxes'} →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
