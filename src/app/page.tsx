import { Hero } from "@/components/sections/Hero";
import { KineticFlow } from "@/components/ui/KineticFlow";
import { ScrollSyncedText } from "@/components/sections/ScrollSyncedText";
import { ScrollZoomReveal } from "@/components/sections/ScrollZoomReveal";
import { ProblemSolution } from "@/components/sections/ProblemSolution";
import { IndustryGrid } from "@/components/sections/IndustryGrid";
import { ProductsShowcase } from "@/components/sections/ProductsShowcase";
import { CtaStrip } from "@/components/sections/CtaStrip";
import { TcoCalculator } from "@/components/sections/TcoCalculator";
import { LifecycleShowcase } from "@/components/sections/LifecycleShowcase";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <Hero />
      <ProductsShowcase />
      <CtaStrip />
      <TcoCalculator />
      <LifecycleShowcase />
      <KineticFlow />
      <ScrollSyncedText />
      <ScrollZoomReveal />
      <ProblemSolution />
      <IndustryGrid />
    </div>
  );
}
