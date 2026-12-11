import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { LoadingProvider } from "./context/LoadingProvider";

const Character = lazy(() => import("./components/Character"));
const MainContainer = lazy(() => import("./components/MainContainer"));
const MyWorks = lazy(() => import("./pages/MyWorks"));
const Play = lazy(() => import("./pages/Play"));
const CaseStudyPosture = lazy(() => import("./pages/CaseStudyPosture"));
const CaseStudyDeportivo = lazy(() => import("./pages/CaseStudyDeportivo"));

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <LoadingProvider>
              <Suspense>
                <MainContainer>
                  <Suspense>
                    <Character />
                  </Suspense>
                </MainContainer>
              </Suspense>
            </LoadingProvider>
          }
        />
        <Route
          path="/myworks"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <MyWorks />
            </Suspense>
          }
        />
        <Route
          path="/cas-client/posture"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <CaseStudyPosture />
            </Suspense>
          }
        />
        <Route
          path="/cas-client/deportivo"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <CaseStudyDeportivo />
            </Suspense>
          }
        />
        <Route
          path="/play"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <Play />
            </Suspense>
          }
        />
      </Routes>
      <Analytics />
      <SpeedInsights />
    </BrowserRouter>
  );
}
