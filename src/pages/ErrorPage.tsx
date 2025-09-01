import Banner from "../components/global/Banner";
import ErrorFallback from "../components/global/ErrorFallback";
import Footer from "../components/global/Footer";
import Header from "../components/global/Header";

export default function ErrorPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Banner/>
      <Header contrast={""} onContrastChange={function (mode: string): void {
        throw new Error("Function not implemented.");
      } }/>
      <div className="flex-1">
        <ErrorFallback />
      </div>
    <Footer/>
    </div>
  );
}


     