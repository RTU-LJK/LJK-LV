import { useEffect, useState } from "react";
import { CONTRAST_THEME } from "../theme/contrastTheme";
import { Phone, Smartphone, Mail, MapPin, Clock, Facebook, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  const [contrast, setContrast] = useState<string>(
    document.documentElement.getAttribute("data-contrast") || "default"
  );

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setContrast(document.documentElement.getAttribute("data-contrast") || "default");
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-contrast"],
    });
    return () => observer.disconnect();
  }, []);

  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;

  const logoObj: Record<string, string> = {
    default: "/images/logo-shadow.png",
    "contrast-1": "/images/logo-black.png",
    "contrast-2": "/images/logo-white.png",
    "contrast-3": "/images/logo-yellow.png",
    "contrast-4": "/images/logo-black.png",
  };
  const logoUrl = logoObj[contrast] || logoObj.default;

  return (
    <footer
      style={{
        backgroundColor: styles.waveColor,
        color: styles.buttonText,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", overflow: "hidden", lineHeight: 0 }}>
        <svg
          viewBox="0 0 1440 150"
          preserveAspectRatio="none"
          style={{ display: "block", width: "100%", height: "100px" }}
        >
          <path
            fill={styles.bg}
            d="
              M0,0 
              C 180,40  360,-40  540,40
              C 720,120 900,-40 1080,40
              C 1260,120 1440,0 1440,0
              L1440,0 L0,0 Z
            "
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto px-4 py-16 flex flex-col md:flex-row gap-10">

        <div className="flex-1 text-left">
          <img src={logoUrl} alt="LJK Logo" className="h-20 mb-4" />
          <div className="text-lg font-semibold mb-1">Rīgas Tehniskās universitātes</div>
          <div className="text-lg font-semibold">Liepājas Jūrniecības koledža</div>
        </div>

        <div className="flex-1 text-left flex flex-col gap-2">
          <div className="text-lg font-bold mb-3">Sazinies</div>
          <div className="flex items-center gap-2">
            <Phone size={20} style={{ color: styles.buttonText }} />
            <span>+371 63424880</span>
          </div>
          <div className="flex items-center gap-2">
            <Smartphone size={20} style={{ color: styles.buttonText }} />
            <span>+371 29130491</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail size={20} style={{ color: styles.buttonText }} />
            <span>kanceleja@ljk.lv</span>
          </div>
          <br/>
          <div className="flex items-center gap-2">
            <MapPin size={20} style={{ color: styles.buttonText }} />
            <span>Uliha ielā 5, Liepāja, LV-3401</span>
          </div>
          <div className="flex items-start gap-2">
            <Clock size={20} style={{ color: styles.buttonText }} />
            <div>
              <div>Pirmdien - Ceturtdien: 08:00 - 16:30</div>
              <div>Piektdien: 08:00 - 14:00</div>
            </div>
          </div>
        </div>

        <div className="flex-1 text-left flex flex-col gap-4">
  <div>
    <div className="text-lg font-bold mb-3">Seko mums</div>
    <div className="flex gap-4 items-center">
      <a href="https://www.facebook.com/ljk.lv" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
        <Facebook size={24} style={{ color: styles.buttonText }} />
      </a>
      <a href="https://www.instagram.com/ljk.lv/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
        <Instagram size={24} style={{ color: styles.buttonText }} />
      </a>
      <a href="https://www.tiktok.com/@ljk.lv" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
        <svg fill={styles.buttonText} width="24px" height="24px" viewBox="0 0 256 256" id="Flat" xmlns="http://www.w3.org/2000/svg">
          <path d="M224,72a44.04978,44.04978,0,0,1-44-44,12,12,0,0,0-12-12H128a12,12,0,0,0-12,12V156a16,16,0,1,1-22.85107-14.46631,12.0001,12.0001,0,0,0,6.85058-10.83886L100,89.05569a11.99969,11.99969,0,0,0-14.10352-11.814A80.00515,80.00515,0,1,0,180,156l-.00049-29.32812A107.476,107.476,0,0,0,224,136a12,12,0,0,0,12-12V84A12,12,0,0,0,224,72Zm-12,39.15381a83.22823,83.22823,0,0,1-36.99268-14.91211,12,12,0,0,0-19.00781,9.74121L156,156a56,56,0,1,1-80-50.63965l-.00049,18.64795A39.99736,39.99736,0,1,0,140,156V40h17.06006A68.19054,68.19054,0,0,0,212,94.94Z"/>
        </svg>
      </a>
      <a href="https://www.youtube.com/@RTU-LJK" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
        <Youtube size={24} style={{ color: styles.buttonText }} />
      </a>
    </div>
  </div>
  <div className="flex flex-col gap-4 mt-4 items-start">
    <img
      src="https://ljk.lv/storage/images/obPRVYLFyb87Q9ie3DvzQ9OFsh7mzStnZz5RItXc.png"
      alt=""
      className="h-15 bg-white pr-23.5 object-contain"
    />
    <img
      src="https://ljk.lv/storage/images/w0MUovecTXh9KoXVmkAQyJ74atTkSdZYmL6aR7nU.jpg"
      alt="Banner 2"
      className="h-20 object-contain"
    />
  </div>
</div>
      </div>
      {/* Copyright mark: left-aligned on mobile, absolute bottom left on desktop */}
      <div
        className="w-full text-left px-4 mb-20 
        -mt-12
        md:absolute md:left-80 md:bottom-2 md:mb-0 md:w-auto md:px-0 md:pb-14"
        style={{
          color: styles.bg2,
          fontSize: 12,
          pointerEvents: "none"
        }}
      >
        © {new Date().getFullYear()} RTU Liepājas Jūrniecības koledža. Visas tiesības aizsargātas.
      </div>
    </footer>
  );
}
