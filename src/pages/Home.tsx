// src/pages/Home.tsx
import Imagestrip from '../components/homePage/ImageStrip';
import AktualitatesWithCalendar from '../components/homePage/AktualitatesWithCalendar';
import Programmas from '../components/homePage/Programmas';
import AktualitatesText from '../components/homePage/AktualitatesText';
import Vertibas from '../components/homePage/Vertibas';
import Partneri from '../components/homePage/Partneri';

export default function Home() {
  return (
    <>
      {/* Let ImageStrip fetch highlighted articles directly */}
      <Imagestrip imageSize={2400} limit={5} />
      <AktualitatesWithCalendar />
      <AktualitatesText />
      <Programmas />
      <Vertibas />
      <Partneri />
    </>
  );
}
