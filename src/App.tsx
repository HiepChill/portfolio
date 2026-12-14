import { lazy, Suspense } from "react";
import { MotionConfig } from "framer-motion";
import { Routes, Route } from "react-router-dom";
import Index from "./pages/Index";

const ProjectPage = lazy(() => import("./pages/ProjectPage"));
const JournalPage = lazy(() => import("./pages/JournalPage"));
const JournalPostPage = lazy(() => import("./pages/JournalPostPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

const App = () => (
  <MotionConfig reducedMotion="user">
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
        <Route path="/journal" element={<JournalPage />} />
        <Route path="/journal/:slug" element={<JournalPostPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  </MotionConfig>
);

export default App;
