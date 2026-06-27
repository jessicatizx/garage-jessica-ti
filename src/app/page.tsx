import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import AppraisalForm from "@/components/AppraisalForm";
import ScrollReveal from "@/components/ScrollReveal";
import SellingServices from "@/components/SellingServices";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";

export default function AppraisalPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustStrip />
        <AppraisalForm />
        <ScrollReveal />
        <SellingServices />
        <FAQ />
        <FinalCTA />
      </main>
    </>
  );
}
