import { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "@/lib/auth";
import { Layout } from "@/components/site/layout";
import HomePage from "@/pages/home";
import "./index.css";

const AboutPage = lazy(() => import("@/pages/about"));
const NewsPage = lazy(() => import("@/pages/news"));
const NewsDetailPage = lazy(() => import("@/pages/news-detail"));
const EventsPage = lazy(() => import("@/pages/events"));
const EventDetailPage = lazy(() => import("@/pages/event-detail"));
const TracksPage = lazy(() => import("@/pages/tracks"));
const TrackDetailPage = lazy(() => import("@/pages/track-detail"));
const InitiativesPage = lazy(() => import("@/pages/initiatives"));
const LabsPage = lazy(() => import("@/pages/labs"));
const ProjectsPage = lazy(() => import("@/pages/projects"));
const CommunityPage = lazy(() => import("@/pages/community"));
const ContactPage = lazy(() => import("@/pages/contact"));
const AuthPage = lazy(() => import("@/pages/auth"));
const ProfilePage = lazy(() => import("@/pages/profile"));
const DashboardPage = lazy(() => import("@/pages/admin/dashboard"));
const NewsFormPage = lazy(() => import("@/pages/admin/news-form"));
const EventFormPage = lazy(() => import("@/pages/admin/event-form"));
const NotFoundPage = lazy(() => import("@/pages/not-found"));
const CurriculoPage = lazy(() => import("@/pages/curriculo"));

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Suspense fallback={<div className="min-h-svh bg-base" />}>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="a-mint" element={<AboutPage />} />
              <Route path="noticias" element={<NewsPage />} />
              <Route path="noticias/:slug" element={<NewsDetailPage />} />
              <Route path="eventos" element={<EventsPage />} />
              <Route path="eventos/:slug" element={<EventDetailPage />} />
              <Route path="trilhas" element={<TracksPage />} />
              <Route path="trilhas/:slug" element={<TrackDetailPage />} />
              <Route path="iniciativas" element={<InitiativesPage />} />
              <Route path="labs" element={<LabsPage />} />
              <Route path="projetos" element={<ProjectsPage />} />
              <Route path="comunidade" element={<CommunityPage />} />
              <Route path="curriculo" element={<CurriculoPage />} />
              <Route path="contato" element={<ContactPage />} />
              <Route path="entrar" element={<AuthPage />} />
              <Route path="perfil" element={<ProfilePage />} />
              <Route path="admin" element={<DashboardPage />} />
              <Route path="admin/noticias/nova" element={<NewsFormPage />} />
              <Route path="admin/noticias/:id" element={<NewsFormPage />} />
              <Route path="admin/eventos/novo" element={<EventFormPage />} />
              <Route path="admin/eventos/:id" element={<EventFormPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Suspense>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
