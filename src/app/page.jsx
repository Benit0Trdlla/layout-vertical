import Header from "./components/Header";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full">
      <Header />
      <div className="flex flex-1 items-center justify-center">
        <Hero />
      </div>
      <Footer />
    </div>
  );
}