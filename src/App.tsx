import React, { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AnnouncementBar } from "./components/AnnouncementBar";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { PricingPage } from "./pages/PricingPage";
import { EnterprisePage } from "./pages/EnterprisePage";
import { AiPage } from "./pages/AiPage";
import { ScreenRecorderPage } from "./pages/ScreenRecorderPage";
import { UseCaseSalesPage } from "./pages/UseCaseSalesPage";
import { CustomersPage } from "./pages/CustomersPage";
import { WebcamMicTestPage } from "./pages/WebcamMicTestPage";
import { AuthPage } from "./pages/AuthPage";
import { DownloadPage } from "./pages/DownloadPage";

const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <div style={{ position: "sticky", top: 0, zIndex: 60 }}>
        <AnnouncementBar />
        <Navbar />
      </div>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/enterprise" element={<EnterprisePage />} />
        <Route path="/ai" element={<AiPage />} />
        <Route path="/screen-recorder" element={<ScreenRecorderPage />} />
        <Route path="/webcam-recorder" element={<ScreenRecorderPage />} />
        <Route path="/use-case" element={<UseCaseSalesPage />} />
        <Route path="/use-case/:slug" element={<UseCaseSalesPage />} />
        <Route path="/customers" element={<CustomersPage />} />
        <Route path="/webcam-mic-test" element={<WebcamMicTestPage />} />
        <Route path="/download" element={<DownloadPage />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/signup" element={<AuthPage mode="signup" />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
