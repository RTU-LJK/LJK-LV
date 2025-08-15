import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useContrast } from "../../hooks/useContrast";

export default function ScrollToTopButton() {

  const { styles } = useContrast();

  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 100);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  

  return (
    <button
      onClick={() =>
        window.scrollTo({ top: 0, behavior: "smooth" })
      }
      aria-label="Scroll to top"
      // 4. Inline style no CONTRAST_THEME
      style={{
        border: `1px solid ${styles.buttonText}`,
        backgroundColor: styles.element,
        color: styles.linkText,
   
      }}
      className={`
        fixed bottom-4 right-4 z-50 w-12 h-12 rounded-full cursor-pointer
        transition-all  hover:scale-105 duration-300 ease-in-out
        ${visible ? "opacity-100" : "opacity-0 pointer-events-none"}
        hidden min-[899px]:flex items-center justify-center
      `}
    >
      <ArrowUp className="w-6 h-6" />
    </button>
  );
}
