import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { legalPages } from "./data/legal";
import { AreaPage } from "./pages/Area";
import { AreasPage } from "./pages/Areas";
import { ArticlePage } from "./pages/Article";
import { Buy } from "./pages/Buy";
import { Contact } from "./pages/Contact";
import { FaqPage } from "./pages/FaqPage";
import { Home } from "./pages/Home";
import { HomeDetail } from "./pages/HomeDetail";
import { Invest } from "./pages/Invest";
import { Journal } from "./pages/Journal";
import { Legal } from "./pages/Legal";
import { NewDevelopments } from "./pages/NewDevelopments";
import { NotFound } from "./pages/NotFound";
import { Rent } from "./pages/Rent";
import { Sell } from "./pages/Sell";
import { Stories } from "./pages/Stories";
import { Team } from "./pages/Team";
import { Valuation } from "./pages/Valuation";

export const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="buy" element={<Buy />} />
      <Route path="buy/:slug" element={<HomeDetail />} />
      <Route path="rent" element={<Rent />} />
      <Route path="new-developments" element={<NewDevelopments />} />
      <Route path="sell" element={<Sell />} />
      <Route path="valuation" element={<Valuation />} />
      <Route path="areas" element={<AreasPage />} />
      <Route path="areas/:slug" element={<AreaPage />} />
      <Route path="invest" element={<Invest />} />
      <Route path="team" element={<Team />} />
      <Route path="stories" element={<Stories />} />
      <Route path="journal" element={<Journal />} />
      <Route path="journal/:slug" element={<ArticlePage />} />
      <Route path="faq" element={<FaqPage />} />
      <Route path="contact" element={<Contact />} />
      {legalPages.map((p) => (
        <Route key={p.path} path={p.path} element={<Legal page={p} />} />
      ))}
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
);
