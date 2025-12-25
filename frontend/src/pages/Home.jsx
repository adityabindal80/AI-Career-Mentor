import Navbar2 from "../components/Navbar2";
import Hero from "../components/Hero";
import Featurs from "../components/Featurs";
import HowItWorks from "../components/HowWork";

export default function Home() {
  return (
    <>
      <Navbar2 />
      {/* IMPORTANT: push content below fixed navbar */}
      <main className="pt-20">
        <Hero />
        <Featurs />
        <HowItWorks />
      </main>
    </>
  );
}
