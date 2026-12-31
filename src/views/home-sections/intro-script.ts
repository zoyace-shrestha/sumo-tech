export const SEEN_KEY = "stIntro";
export const SLOW_LINE = "2g|3g";

/** Runs before first paint: claims the first screen for the film, once per visitor. */
export const INTRO_SCRIPT = `(function(d){try{var n=navigator.connection||{};if(localStorage.${SEEN_KEY}||location.hash||matchMedia("(prefers-reduced-motion:reduce)").matches||n.saveData||/${SLOW_LINE}/.test(n.effectiveType||""))return;d.setAttribute("data-intro","");setTimeout(function(){window.__introRuns||d.removeAttribute("data-intro")},5000)}catch(e){}})(document.documentElement)`;

