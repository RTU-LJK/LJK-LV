import { Link, useNavigate } from "react-router-dom";
import { CONTRAST_THEME } from "../theme/contrastTheme";
import { FAQ } from "../components/elements/FAQ";
import { FAQItem } from "../components/elements/FAQItem";
import LocationMap from "../components/elements/LocationMap";
import ContactForm from "../components/elements/ContactForm";

interface Card {
  to: string;
  title: string;
  img?: string;
}

// Top row cards (with images)
const topCards: Card[] = [
  { to: "/uznemsana/pec-pamatskolas", title: "Vēlos mācīties Jūrskolā pēc 9. klases", img: "/images/kartinas/pec-pamatskolas.png" },
  { to: "/uznemsana/pec-vidusskolas", title: "Vēlos mācīties Koledžā pēc 12. klases", img: "/images/" },
  { to: "/uznemsana/pec-jurskolas", title: "Vēlos mācīties Koledžā pēc jūrskolas", img: "/images/grafiki.jpg" },
];

// Bottom row items transformed into buttons
const bottomCards: Card[] = [
  { to: "/uznemsanas-noteikumi", title: "Noteikumi" },
  { to: "/studentiem/aptaujas", title: "Medicīniskā komisija" },
  { to: "/uznemsana/rezultati", title: "Rezultāti" },
  { to: "/studentiem/aptaujas", title: "Dokumenti" },
];

export default function UznemsanaPage() {
  const navigate = useNavigate();
  const contrast = document.documentElement.getAttribute("data-contrast") || "default";
  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;

  // Render top cards with images
  const renderCards = (cards: Card[], colsClass: string) => (
    <div className={`grid grid-cols-1 ${colsClass} gap-8`}>
      {cards.map(({ to, title, img }) => (
        <Link
          key={to + title}
          to={to}
          className="block overflow-hidden shadow hover:shadow-lg transition-shadow duration-200"
          style={{
            backgroundColor: "transparent",
            transition: "background-color 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.backgroundColor = styles.cardHover!; }}
          onMouseLeave={e => { e.currentTarget.style.backgroundColor = "transparent"; }}
        >
          <div className="h-68 w-full overflow-hidden">
            <img src={img} alt={title} className="w-full h-full object-cover" />
          </div>
          <div className="p-4 text-center" style={{ backgroundColor: styles.element }}>
            <h2 className="text-lg font-semibold" style={{ color: styles.buttonText }}>
              {title}
            </h2>
          </div>
        </Link>
      ))}
    </div>
  );

  // Render bottom items as buttons
  const renderButtons = (cards: Card[]) => (
    <div className="grid grid-cols-1 sm:grid-cols-4 gap-8 pt-3 mb-5">
      {cards.map(({ to, title }) => (
        <button
          key={to + title}
          onClick={() => navigate(to)}
          className="w-full py-4 px-3 rounded transition-colors duration-200 font-semibold"
          style={{
            backgroundColor: styles.element,
            color: styles.buttonText,
            border: 'none',
            cursor: 'pointer',
            transition: 'background-color 0.2s'
          }}
          onMouseEnter={e => { e.currentTarget.style.backgroundColor = styles.cardHover!; }}
          onMouseLeave={e => { e.currentTarget.style.backgroundColor = styles.element!; }}
        >
          {title}
        </button>
      ))}
    </div>
  );

  return (
    <section style={{ background: styles.bg, color: styles.text }}>
      <div className="px-8 py-17 max-w-screen-xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 text-center">
          RTU Liepājas Jūrniecības koledžas Uzņemšana
        </h1>
        <h2 className="text-xl text-center mb-12">
          Esi gaidīts, ja Tevi saista jūra un jūrnieka profesija!
        </h2>

        {renderCards(topCards, "sm:grid-cols-3")}

        <div className="my-14" />

        {renderButtons(bottomCards)}
      </div>

      <LocationMap />

      <div style={{ backgroundColor: styles.bg2 }}>
        <FAQ>
        <FAQItem question="Ko darīt, ja nav kārtoti centralizētie eksāmeni matemātikā, latviešu valodā un/vai angļu valodā?"
            
        answer={
        <>
        Ja eksāmeni nav nokārtoti, tad <strong>Jūs tāpat varat iestāties -</strong> šajā gadījumā ņemsim vērā
          jūsu skolas matemātikas, latviešu valodas vai angļu valodās atzīmi vai gada atzīmi no
          sekmju izraksta. <strong>Katrs konkrētais gadījums tiek izvērtēts atsevišķi.</strong>
        </> 
          }
        />
        <FAQItem
          question="Ja ir apgūta kāda cita augstākās izglītības programma, vai būs vēlreiz jāapgūst studiju kursi, kuri jau ir pabeigti iepriekš ?"
          answer={
            <>
            Ja apgūtie programmas studiju kursi sakrīt, uzrakstot iesniegumu atzīšanas komisijai un
              objektīvi tos izvērtējot, var iestāties vēlākos studiju posmos un apgūt tikai tos studiju
              kursus, kuros kredītpunkti netika pielīdzināti. Ja sakrīt vien daži priekšmeti, tad labāk
              stāties caur uzņemšanu uz pirmo studiju semestri un vēlāk, studiju procesā katru semestri pielīdzināt iepriekš apgūtajiem studiju kursiem.
              Šos studiju kursus attiecīgi var neapmeklēt un <strong>par kredītpunktiem nemaksāt.</strong>
            </>
          }
        />
        <FAQItem question="Cik programmās drīkst iesniegt dokumentus?" answer="Uzņemšanā pieteikumā drīkst iesniegt dokumentus tikai uz vienu studiju programmu." />
        <FAQItem
          question="Kam ir tiesības studēt RTU LJK?"
          answer={
            <>
          Tiesības studēt RTU LJK ir vienādas Latvijas pilsonim, Latvijas nepilsonim, Eiropas
            Savienības pilsonim, Eiropas ekonomiskās zonas pilsonim vai Šveices Konfederācijas
            pilsonim, un Eiropas Kopienas pastāvīgajam iedzīvotājam, kuram <strong>ir derīga uzturēšanās atļauja.</strong>
            </>
          }
        />

        <FAQItem
          question="Ar kādu izglītību ir tiesības studēt RTU LJK?"
          answer={
            <>
          <p>Tiesības studēt RTU LJK ir Latvijas Republikas pilsoņiem un patstāvīgiem iedzīvotājiem <strong>pēc vispārējās klātienes pamatizglītības </strong>
            ar apmācību latviešu valodā vai pēc profesionālās <strong>vidējās izglītības</strong> programmas.</p><br/> 
            <p>Tiesības studēt <strong>pilna laika </strong>studiju programmās ir pēc <strong>vispārējās vidējās un profesionālās vidējās izglītības</strong>, kā arī ārzemniekam ar dokumentu, kas
            apliecina Latvijā atzītas studiju programmas prasības un ir atbilstoša iepriekšējā izglītība  jāveic procedūra Akadēmiskās informācijas centrā (AIC), un kuri pietiekami labi prot valsts valodu.</p><br/>
            <p>Tiesības studēt RTU LJK <strong>nepilna laika</strong> studijās:<br/>
            kuģu mehāniķu nepilna laika studiju programmās tiek uzņemtas personas: 
            ar profesionālo vidējo jūrniecības izglītību (jūrskolu absolventi) vai ar vidējo izglītību un sardzes vai kvalificēta sardzes motorista profesionālo - <strong>kvalifikāciju un ar 12 mēnešu jūras cenzu;</strong></p><br/>
            kuģu vadītāju nepilna laika studiju programmās tiek uzņemtas personas: 
            ar profesionālo vidējo jūrniecības izglītību (jūrskolu absolventi) vai ar vidējo izglītību un sardzes vai kvalificēta sardzes matroža profesionālo - <strong>kvalifikāciju un ar 12 mēnešu jūras cenzu;</strong>
            </>
          }
        />
        <FAQItem
          question="Pēc kādiem nosacījumiem notiek uzņemšana?"
          answer={
            <>
          RTU LJK uzņemšana notiek<strong> bez iestājpārbaudījumiem konkursa kārtībā, </strong><br/>
          ņemot vērā:
            <ul>
              <li>• Vērtējumu summu pamatizglītības dokumentā matemātikā, latviešu valodā, un angļu valodā</li>
              <li>• Izglītības dokumenta vidējo vērtējumu vai pēc vidējās izglītības dokumenta vidējā vērtējuma.</li>
            </ul>
            <br/>
          Reflektantus ar profesionālo vidējo izglītību pilna laika studijām koledžā imatrikulē
          konkursa kārtībā, ņemot vērā: centralizēto profesionālās kvalifikācijas eksāmenu un
          iegūtos vērtējumus profesionālos priekšmetos.
            </>
          }
        />
        <FAQItem
          question="Vai studiju maksu var sadalīt vairākos maksājumos?"
          answer="Jā, studiju maksa tiek sadalīta desmit maksājumos katrā akadēmiskajā gadā. Maksāt
            var par vairākiem mēnešiem uz priekšu, bet tas nemaina studiju maksu."
        />
        <FAQItem
          question="Ja pamatizglītība vai vidējā izglītība ir iegūta ārzemēs, kā var iestāties RTU LJK?"
          answer={
            <>
          Izglītības dokumentiem jābūt notariāli tulkotiem latviešu valodā un apstiprinātiem sertificētā tulkošanas birojā. 
          Papildus ir jāiesniedz Akadēmiskā informācijas centra (AIC) atzinums par izglītības atzīšanu Latvijā.<br />
          Ārvalstīs iegūtā diploma sekmju izrakstā jābūt vērtējumiem tajos mācību priekšmetos,
          kuros uzņemšanas prasībās attiecīgajā studiju programmā noteikti
            </>
          }
        />
        <FAQItem
          question="Vai studiju/mācību laikā ir paredzēta prakse jūrā un cik ilgi?"
          answer="Jā, studiju maksa tiek sadalīta desmit maksājumos katrā akadēmiskajā gadā. Maksāt
            var par vairākiem mēnešiem uz priekšu, bet tas nemaina studiju maksu."
        />
      </FAQ>
      </div>
      
       <ContactForm/>
    </section>
  );
}
