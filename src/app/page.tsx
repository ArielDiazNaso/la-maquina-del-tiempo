import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Collection from "@/components/Collection";
import ShopShowcase from "@/components/ShopShowcase";
import Reviews from "@/components/Reviews";
import CollectorNote from "@/components/CollectorNote";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Collection />
        <ShopShowcase />
        <Reviews />
        <CollectorNote />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
