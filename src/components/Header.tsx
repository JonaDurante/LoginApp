import {} from "react";
import { useTheme } from "../contexts/ThemeContext";
import { useLanguage } from "../contexts/LanguageContext";
import { SunIcon, MoonIcon, GlobeIcon } from "lucide-react";
export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage } = useLanguage();

  return (
    <header className="bg-transparent backdrop-blur shadow-md sticky top-0 z-10 opacity-95">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div>
            <h1 className="tittle-text text-xl font-bold">Login App</h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLanguage(language === "en" ? "es" : "en")}
              className="flex items-center text-main p-2 rounded-full div-nav link-style transition-all"
              aria-label="Toggle Language"
            >
              {language === "en" ? (
                <>
                  <GlobeIcon className="h-5 w-5 mr-1" />
                  <span className="text-sm">EN</span>
                </>
              ) : (
                <>
                  <span className="text-sm mr-1">ES</span>
                  <GlobeIcon className="h-5 w-5" />
                </>
              )}
            </button>
            <button
              onClick={toggleTheme}
              className="text-main p-2 rounded-full div-nav link-style"
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? (
                <SunIcon className="h-5 w-5" />
              ) : (
                <MoonIcon className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
