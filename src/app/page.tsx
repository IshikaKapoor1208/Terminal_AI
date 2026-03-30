import { GlobeNetwork } from "@/components/sections/GlobeNetwork";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { TruckHeroScroll } from "@/components/sections/TruckHeroScroll";
import { TruckIntelligence } from "@/components/sections/TruckIntelligence";
import { TruckWireframe } from "@/components/sections/TruckWireframe";
import { Footer } from "@/components/ui/Footer";

export default function Home() {
  return (
    <div id="top" className="relative bg-surface text-ink">
      <TruckHeroScroll />
      <TruckIntelligence />
      <TruckWireframe />
      <HowItWorks />
      <GlobeNetwork />
      <Footer />
    </div>
  );
}
