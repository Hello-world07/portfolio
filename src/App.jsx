import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";
import Shell from "./components/portfolio/Shell";
import {
  HomePage,
  AboutPage,
  SkillsPage,
  ProjectsPage,
  ProjectPage,
  CertificatesPage,
  ContactPage,
  NotFound,
} from "./components/portfolio/Content";
function LegacyProjects() {
  const location = useLocation();
  const legacy = {
    "#project-expense": "expense-tracker",
    "#project-analytics": "customer-analytics",
  }[location.hash];
  return legacy ? (
    <Navigate replace to={`/projects/${legacy}${location.search}`} />
  ) : (
    <ProjectsPage />
  );
}
function LegacyCertificates() {
  const location = useLocation();
  return <Navigate replace to={`/certificates${location.search}`} />;
}
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Shell />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="skills" element={<SkillsPage />} />
          <Route path="projects" element={<LegacyProjects />} />
          <Route path="projects/:slug" element={<ProjectPage />} />
          <Route path="certificates" element={<CertificatesPage />} />
          <Route path="code" element={<LegacyCertificates />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      <SpeedInsights />
      <Analytics />
    </BrowserRouter>
  );
}
