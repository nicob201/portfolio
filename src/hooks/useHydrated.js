import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// false in the prerendered HTML and while React takes it over, true afterwards.
// For anything that depends on today's date: the build date would be stale.
export const useHydrated = () => useSyncExternalStore(subscribe, () => true, () => false);
