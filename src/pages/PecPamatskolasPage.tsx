import { useEffect, useState } from "react";
import { CONTRAST_THEME } from "../theme/contrastTheme";
import ContactForm from "../components/elements/ContactForm";

const IMAGES = [
	{
		src: "/images/Elina.png",
		title: "Kuģu vadītājs",
		midImg: "/images/sture.png",
		description:
			"Šeit jūs iegūsiet zināšanas un attīstīsiet savas praktiskās prasmes, kas nepieciešamas kuģu vadītāja specialitātē. Lai gan pabeidzot mācības Rīgas Tehniskās universitātes Liepājas Jūrniecības koledžā, protams, nevar uzreiz iegūt kapteiņa kvalifikāciju, taču mācības tajā ieliek nopietnu pamatu profesionālajā ceļā uz šo sapni. Tālākais jau ir jūsu pašu – absolventu rokās, ar kādu neatlaidību jūs virzīsieties uz mērķi un turpināsiet mācīties, lai kļūtu par kapteini. ",
		link: "https://registracija.ljk.lv/pilna_laika/pec-pamatskolas/kugu-vaditajs"
		},
	{
		src: "/images/Davids.png",
		title: "Kuģu mehāniķis",
		midImg: "/images/dzenskruve.png",
		description:
			"Kuģa mehāniķis ir profesija, kas piemērota tehniski domājošiem cilvēkiem. Viņš nodrošina dažādu kuģa iekārtu un mehānismu, to skaitā dzinēja, kas ir kuģa sirds, nepārtrauktu darbību un rūpējas par to uzturēšanu tehniskā kārtībā. Ja rodas kuģa tehniskā aprīkojuma darbības traucējumi, kuģa mehāniķa uzdevums ir noskaidrot bojājuma cēloni un veikt nepieciešamo remontu. Šis darbs prasa izpratni par kuģa iekārtu un mehānismu tehniskajiem procesiem un to savstarpējo mijiedarbību. ",
		link: "https://registracija.ljk.lv/pilna_laika/pec-pamatskolas/kugu-mehanikis"
		}
];

export default function PecPamatskolasPage() {
	const [contrast, setContrast] = useState(
		document.documentElement.getAttribute("data-contrast") || "default"
	);
	useEffect(() => {
		const obs = new MutationObserver(() => {
			setContrast(
				document.documentElement.getAttribute("data-contrast") || "default"
			);
		});
		obs.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ["data-contrast"]
		});
		return () => obs.disconnect();
	}, []);
	const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;

	return (
		<section
			style={{
				background: styles.bg,
				color: styles.text,
				minHeight: "100vh"
			}}
		>
			<div className="mx-auto py-16 flex flex-col items-center max-w-screen-lg md:max-w-screen-xl lg:max-w-6xl xl:max-w-7xl">
				<h1
					className="text-3xl md:text-4xl font-bold text-center mt-3 mb-8"
					style={{ color: styles.text }}
				>
					Studiju programmas
				</h1>
				<div className="grid grid-cols-1 sm:grid-cols-2 gap-x-22 gap-y-8 mb-10 w-full">
					{IMAGES.map((img) => (
						<div key={img.title} className="flex flex-col items-center">
							<img
								src={img.src}
								alt={img.title}
								className="w-70 h-90 object-cover rounded mb-3"
								style={{ background: styles.bg }}
							/>
							<div
								className="text-3xl font-semibold text-center"
								style={{ color: styles.text }}
							>
								{img.title}
							</div>
							{img.midImg && (
								<img
									src={img.midImg}
									alt={img.title + "ikona"}
									className="h-24 my-2 object-contain mt-4 mid-img-float"
								/>
							)}
							<div
								className="text-center mt-2 mb-12 w-full"
								style={{ color: styles.text }}
							>
								<p>{img.description}</p>
							</div>
							<a
								href={img.link}
								target="_blank"
								rel="noopener noreferrer"
								className="mt-auto px-6 py-2 rounded font-medium transition-colors duration-200 shadow text-center transition hover:opacity-90 hover:scale-105"
								style={{
									background: styles.element,
									color: styles.buttonText,
									border: `1px solid ${styles.buttonBorder}`,
									display: "block",
									width: "55%"
								}}
							>
								Esmu gatavs pieteikties
							</a>
						</div>
					))}
				</div>
			</div>

			<section style={{ background: styles.UznemsanaBg, width: '100%', padding: '3rem 0' }}>
				<div className="mx-auto px-4 max-w-screen-md md:max-w-screen-lg xl:max-w-screen-xl">
					<h2 className="text-2xl md:text-5xl font-bold text-center mb-18" style={{ color: styles.buttonText }}>
						Kāpēc mācīties tieši pie mums?
					</h2>
					{/* Row 1: Text left, image right */}
					<div className="flex flex-col md:flex-row items-center mb-14 gap-8">
						<div className="md:w-1/2 w-full text-4xl" style={{ color: styles.buttonText }}>
							Mūsu skolotāji – jūrniecības profesionāļi.
						</div>
						<div className="md:w-1/2 w-full flex justify-center">
							<div style={{ width: 624, height: "auto", background: styles.bg, borderRadius: 16, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
								<img src="/images/KMacities-1.jpg" alt="Kāpēc 1" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
							</div>
						</div>
					</div>
					{/* Row 2: Image left, text right */}
					<div className="flex flex-col md:flex-row items-center mb-14 gap-8">
						<div className="md:w-1/2 w-full flex justify-center order-2 md:order-1">
							<div style={{ width: 624, height: "auto", background: styles.bg, borderRadius: 16, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
								<img src="/images/KMacities-2.jpg" alt="Kāpēc 2" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
							</div>
						</div>
						<div className="md:w-1/2 w-full text-4xl order-1 md:order-2" style={{ color: styles.buttonText }}>
							Modernas mācību telpas un aprīkojums.
						</div>
					</div>
					{/* Row 3: Text left, image right */}
					<div className="flex flex-col md:flex-row items-center gap-8">
						<div className="md:w-1/2 w-full text-4xl" style={{ color: styles.buttonText }}>
							Praktiskas apmācības uz vietas un uz kuģiem.
						</div>
						<div className="md:w-1/2 w-full flex justify-center ">
							<div style={{ width: 624, height: "auto", background: styles.bg, borderRadius: 16, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
								<img src="/images/KMacities-3.jpg" alt="Kāpēc 3" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
							</div>
						</div>
					</div>
				</div>
			</section>
			<ContactForm />
			<style>
				{`
				@keyframes float {
				  0% { transform: translateY(0); }
				  50% { transform: translateY(-16px); }
				  100% { transform: translateY(0); }
				}
				.mid-img-float {
				  transition: filter 0.3s;
				}
				.mid-img-float:hover {
				  animation: float 1.6s ease-in-out infinite;
				  filter: drop-shadow(0 4px 12px rgba(0,0,0,0.12));
				}
				`}
			</style>
		</section>
        
	);
}
