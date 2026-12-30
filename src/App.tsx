import { useCallback, useEffect } from "react";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { useReveal, useRoute } from "./lib/site";
import Docs from "./pages/Docs";
import Home from "./pages/Home";

export default function App() {
  const route = useRoute();
  const key = route.name === "home" ? "home" : `docs:${route.slug}`;
  useReveal(key);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [key]);

  const goSection = useCallback((id: string) => {
    const scroll = () => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    const onHome =
      window.location.hash === "" || window.location.hash === "#" || window.location.hash === "#/";
    if (!onHome) {
      window.location.hash = "#/";
      window.setTimeout(scroll, 180);
    } else {
      scroll();
    }
  }, []);

  const skipToMain = () => {
    document.getElementById("main")?.focus();
  };

  return (
    <div className="site">
      <button type="button" className="skip-link" onClick={skipToMain}>
        跳到正文
      </button>
      <Header route={route} onSection={goSection} />
      <main className="site-main" id="main" tabIndex={-1}>
        {route.name === "home" ? <Home onSection={goSection} /> : <Docs slug={route.slug} />}
      </main>
      <Footer />
    </div>
  );
}
