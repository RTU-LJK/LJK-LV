import { createContext, useContext, useState } from "react";

const ConsentContext = createContext({
  open: false,
  setOpen: (_: boolean) => {},
});

export const ConsentProvider = ({ children }: { children: React.ReactNode }) => {
  const [open, setOpen] = useState(false);
  return (
    <ConsentContext.Provider value={{ open, setOpen }}>
      {children}
    </ConsentContext.Provider>
  );
};

export const useConsent = () => useContext(ConsentContext);
