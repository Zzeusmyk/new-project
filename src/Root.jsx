import { Routes, Route } from "react-router-dom";
import SiteLayout from "./site/SiteLayout";
import Home from "./site/pages/Home";
import Services from "./site/pages/Services";
import Work from "./site/pages/Work";
import About from "./site/pages/About";
import Contact from "./site/pages/Contact";
import NotFound from "./site/pages/NotFound";
import App from "./App"; // the Aurora component gallery + dashboard

export default function Root() {
  return (
    <Routes>
      {/* Marketing site */}
      <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="work" element={<Work />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Standalone component library showcase */}
      <Route path="/showcase" element={<App />} />
    </Routes>
  );
}
