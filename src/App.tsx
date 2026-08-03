import { useLenis } from "./lib/useLenis";
import ScrollProgress from "./components/ScrollProgress";
import Header from "./components/Header";
import WhatsAppFloat from "./components/WhatsAppFloat";
import Hero from "./sections/Hero";
import Differentials from "./sections/Differentials";
import Categories from "./sections/Categories";
import WheyFeature from "./sections/WheyFeature";
import CreatineFeature from "./sections/CreatineFeature";
import Brands from "./sections/Brands";
import Testimonials from "./sections/Testimonials";
import Location from "./sections/Location";
import Footer from "./sections/Footer";

export default function App() {
  useLenis();

  return (
    <>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Differentials />
        <Categories />
        <WheyFeature />
        <CreatineFeature />
        <Brands />
        <Testimonials />
        <Location />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
