import { createContext, useContext } from "react";

/**
 * started: false while the intro loader is still on screen
 * delay:   seconds the page animations wait before they begin
 *          (about half a second behind the loader curtain, almost none on normal navigation)
 */
export const IntroContext = createContext({ started: true, delay: 0.1 });
export const useIntro = () => useContext(IntroContext);
