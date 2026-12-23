import { useSyncExternalStore } from "react";

const formatter = new Intl.DateTimeFormat("es-AR", {
  timeZone: "America/Argentina/Cordoba",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

const currentTime = () => formatter.format(new Date());

// The prerendered HTML can't know the time, so it ships a placeholder of the same width
const placeholder = () => "--:--";

const subscribe = (onChange) => {
  const id = setInterval(onChange, 15000);
  return () => clearInterval(id);
};

// "HH:MM" in Córdoba, refreshed often enough that the minute never lags much
export const useCordobaTime = () => useSyncExternalStore(subscribe, currentTime, placeholder);
