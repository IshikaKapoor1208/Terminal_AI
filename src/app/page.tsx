import { Navbar } from "@/components/ui/Navbar";
import { GlobeFooter } from "@/sections/GlobeFooter";
import { TruckHeroScroll } from "@/sections/TruckHeroScroll";
import { TruckWireframe } from "@/sections/TruckWireframe";

export default function Home() {
  return (
    <main className="relative bg-surface text-ink">
      <Navbar />
      <TruckHeroScroll />
      <TruckWireframe />
      <GlobeFooter />
    </main>
  );
}
