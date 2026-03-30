import { Footer } from "@/components/ui/Footer";

export default function PlatformPage() {
  return (
    <>
      <section className="bg-[#050505] px-6 py-16 md:px-12 md:py-24">
        <section className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-6xl items-center">
          <div className="max-w-3xl">
            <p className="text-[11px] uppercase tracking-[0.4em] text-[#7dffb0]">Platform</p>
            <h1 className="mt-5 text-balance text-5xl font-semibold leading-[0.92] text-white md:text-7xl">
              A freight intelligence platform designed like a realtime operating system.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/60">
              Terminal unifies yard activity, fleet context, and AI-led decisioning into a premium
              control layer for logistics teams.
            </p>
          </div>
        </section>
      </section>
      <Footer />
    </>
  );
}
