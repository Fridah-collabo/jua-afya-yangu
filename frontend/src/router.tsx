import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import AboutPage from "./pages/AboutPage";
import DiseaseDetailPage from "./pages/DiseaseDetailPage";
import DiseasesPage from "./pages/DiseasesPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "magonjwa", element: <DiseasesPage /> },
      { path: "magonjwa/:slug", element: <DiseaseDetailPage /> },
      {
        path: "hospitali",
        // The map library is heavy, so this route is code-split.
        lazy: async () => ({ Component: (await import("./pages/HospitalsPage")).default }),
      },
      { path: "kuhusu", element: <AboutPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
