import { createContext, useContext, useEffect, useState } from "react";
import Loader from "../components/Loader";
import { can3D } from "../lib/gpu";

// Loading state shared between the loader UI and the 3D character (which reports
// its progress through `setLoading`).
const LoadingContext = createContext(null);

export function LoadingProvider({ children }) {
  // The loader waits for the 3D character, which only renders above 1024px.
  // Below that it would never complete, so skip it (like mobile) and run the
  // intro effects directly.
  const [isLoading, setIsLoading] = useState(() => can3D());
  const [loadingPercent, setLoading] = useState(0);

  const value = { isLoading, setIsLoading, setLoading };

  useEffect(() => {
    // No 3D loader below 1024px, so run the intro effects right away.
    if (!can3D()) {
      import("../effects/initialFX").then((mod) => {
        if (mod.initialFX) setTimeout(() => mod.initialFX(), 100);
      });
    }
  }, []);

  useEffect(() => {}, [loadingPercent]);

  return (
    <LoadingContext.Provider value={value}>
      {isLoading && <Loader percent={loadingPercent} />}
      <main className="main-body">{children}</main>
    </LoadingContext.Provider>
  );
}

export function useLoading() {
  const ctx = useContext(LoadingContext);
  if (!ctx) {
    throw new Error("useLoading must be used within a LoadingProvider");
  }
  return ctx;
}
