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
import { lazy } from "react";
import { portfolio } from "./data/portfolio";
import { HomePage } from "./components/portfolio/HomePage";
const loadContent = () => import("./components/portfolio/Content");
const page = name => lazy(() => loadContent().then(module => ({ default: module[name] })));
const AboutPage = page("AboutPage");
const SkillsPage = page("SkillsPage");
const ProjectsPage = page("ProjectsPage");
const ProjectPage = page("ProjectPage");
const CertificatesPage = page("CertificatesPage");
const ContactPage = page("ContactPage");
const NotFound = page("NotFound");
function LegacyProjects() {
  const location = useLocation();
  const legacy = {
    "#project-expense": "expense-tracker",
    "#project-analytics": "customer-analytics",
  }[location.hash];
  const project = portfolio.projects.find(project => project.slug === legacy);
  return project ? (
    <Navigate replace to={`${project.url}${location.search}`} />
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
