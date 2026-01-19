import CoffeeScroll from "@/components/CoffeeScroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="bg-background min-h-screen">
        <CoffeeScroll />
      </main>
      <Footer />
    </>
  );
}
