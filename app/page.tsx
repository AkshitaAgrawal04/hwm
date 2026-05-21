import { FAQ, Footer, Features, Hero, HowItWorks, LiveStatus, Navbar, TrustBar } from "./components";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans scroll-smooth">
      <Navbar />
      <main className="relative">
        <Hero />
        <TrustBar />
        <HowItWorks />
        <Features />
        <LiveStatus />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
