import { createContext, useContext, useState, useCallback } from "react";
import { SECTIONS } from "../lib/theme";

const NavContext = createContext(null);

export function NavProvider({ children }) {
  const [active, setActive] = useState(SECTIONS[0].id);
  const [flying, setFlying] = useState(false);

  const goTo = useCallback((id) => {
    setActive(id);
  }, []);

  const value = { active, goTo, flying, setFlying, sections: SECTIONS };

  return <NavContext.Provider value={value}>{children}</NavContext.Provider>;
}

export function useNav() {
  const ctx = useContext(NavContext);
  if (!ctx) throw new Error("useNav must be used within NavProvider");
  return ctx;
}
