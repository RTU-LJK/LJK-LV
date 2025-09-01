// src/theme/contrastTheme.ts

export interface ContrastStyles {
  bg?: string;
  text: string;
  border?: string;
  hover: string;
  

  bgOverlay?: string;
  buttonBg?: string;
  buttonBorder?: string;
  textOutline?: string;
  buttonHover?: string;
  buttonText?: string;
  linkBg?: string;
  linkHover?: string;
  linkText?: string;
  waveColor?: string;
  highlight?: string;
  bg2?: string;
  info?: string;
  element?: string;
  cardHover?: string;
  UznemsanaBg?: string;
  ListMainTitle?: string;
  ListSubTitle?: string; 
  tag?: string;
}

export const CONTRAST_THEME: Record<string, ContrastStyles> = {
  default: {
    bg: "#ffffff",
    text: "#2A2A2A",
    border: "#1B6250",
    hover: "#256250",
    bg2: "#F8F9FA",

    UznemsanaBg: 'linear-gradient(90deg, #20396F 0%, #20396F 60%, #1C474E 100%)',
    bgOverlay: "rgba(0,0,0,0.4)",
    buttonBg: "rgba(255,255,255,0.4)",
    buttonBorder: "#1B6250",
    buttonHover: "rgba(255,255,255,0.7)",
    buttonText: "#ffffff",
    linkBg: "#1B6250",
    linkHover: "#2E7A68",
    linkText: "#ffffff",
    textOutline: "transparent",
    waveColor: "#1B6250",
    highlight: "#1B6250",
    info: "#6C757D",
    element: "#1B6250",
    tag: "#EEF2F7",
    cardHover: "#1A685D",
    ListMainTitle: "#99A1AF",
    ListSubTitle: "#E5E7EB",

  },
  "contrast-1": {
    bg: "#ffffff",
    text: "#000000",
    border: "#000000",
    hover: "#555555",
    bg2: "#CCCCCC",

    bgOverlay: "rgba(0,0,0,0.4)",
    buttonBg: "rgb(255, 255, 255)",
    buttonHover: "rgba(0,0,0,0.7)",
    buttonText: "#000000",
    buttonBorder: "#000000",
    linkBg: "#ffffff",
    linkHover: "#555555",
    linkText: "#000000",
    textOutline: "#ffffff",
    waveColor: "#ffffff",
    highlight: "#000000",
    element: "#CCCCCC",
    tag: "#CCCCCC",
    UznemsanaBg: "#CCCCCC",
  },
  "contrast-2": {
    bg: "#000000",
    text: "#ffffff",
    border: "#ffffff",
    hover: "#cccccc",
    bg2:"#333333",

    bgOverlay: "rgba(0,0,0,0.4)",
    buttonBg: "rgba(255,255,255,0.4)",
    buttonBorder: "#ffffff",
    buttonHover: "rgba(255,255,255,0.7)",
    buttonText: "#ffffff",
    linkBg: "#000000",
    linkHover: "#222222",
    linkText: "#ffffff",
    textOutline: "#000000",
    waveColor: "#000000",
    highlight: "#ffffff",
    element:"#333333",
    tag: "#333333",
    UznemsanaBg: "#333333",
  },
  "contrast-3": {
    bg: "#000000",
    text: "#FFF86E",
    border: "#FFF86E",
    hover: "#ffff99",
    bg2:"#333216",

    bgOverlay: "rgba(0,0,0,0.4)",
    buttonBg: "rgba(255,255,255,0.4)",
    buttonBorder: "#FFF86E",
    buttonHover: "#FFF86E",
    buttonText: "#FFF86E",
    linkBg: "#000000",
    linkHover: "#222222",
    linkText: "#FFF86E",
    textOutline: "#000000",
    waveColor: "#000000",
    highlight: "#FFF86E",
    element:"#333216",
    tag: "#333216",
    UznemsanaBg: "#333216",
  },
  "contrast-4": {
    bg: "#FFF86E",
    text: "#000000",
    border: "#000000",
    hover: "#333333",
    bg2: "#CCC658",

    bgOverlay: "rgba(0,0,0,0.4)",
    buttonBg: "rgba(255,255,255,0.4)",
    buttonBorder: "#000000",
    buttonHover: "#000000",
    buttonText: "#000000",
    linkBg: "#FFF86E",
    linkHover: "#e0e060",
    linkText: "#000000",
    textOutline: "#FFF86E",
    waveColor: "#FFF86E",
    highlight: "#000000",
    tag: "#CCC658",
    element: "#CCC658",
    UznemsanaBg: "#CCC658",
  },
};
