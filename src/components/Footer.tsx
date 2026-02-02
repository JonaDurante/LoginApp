import { useLanguage } from "../contexts/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="max-w-full h-fit flex flex-row items-center justify-center text-sm bg-black text-gray-100 py-1 gap-3">
      <div className="flex flex-row justify-start ">
        <div className="flex items-center">
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/JonaDurante"
              target="_blank"
              rel="noopener noreferrer"
              title={t("footer.githubTitle")}
              aria-label={t("footer.githubTitle")}
              className="flex items-center gap-1 text-gray-100 hover:bg-orange-700 hover:text-white rounded-full px-2 py-1 transition-colors"
            >
              <span>GitHub</span>
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 2C6.477 2 2 6.484 2 12.012c0 4.425 2.867 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.461-1.11-1.461-.908-.62.069-.608.069-.608 1.004.07 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.91.832.091-.646.35-1.088.636-1.339-2.221-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.254-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.338 1.909-1.295 2.748-1.025 2.748-1.025.546 1.378.202 2.396.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.847-2.337 4.695-4.566 4.944.359.309.678.919.678 1.852 0 1.336-.012 2.417-.012 2.747 0 .268.18.579.688.481C19.135 20.19 22 16.437 22 12.012 22 6.484 17.523 2 12 2z" />
              </svg>
            </a>
          </div>
          -
          <div className="flex items-center gap-2 ml-2">
            {new Date().getFullYear()} Jonathan Durante - Portfolio
          </div>
        </div>
      </div>
    </footer>
  );
}
