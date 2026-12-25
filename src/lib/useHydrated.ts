import { useSyncExternalStore } from "react";

const never = () => () => {};

/** False while the page still has to match the built HTML, true right after. */
export const useHydrated = () => useSyncExternalStore(never, () => true, () => false);
