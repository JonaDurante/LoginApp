import { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import Login from "./Login";
import Register from "./Register";
import ViewToken from "./ViewToken";

type TabType = "login" | "register" | "token";

export default function Auth() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabType>("login");

  return (
    <div className="flex items-center justify-center px-4 py-12">
      <div className="w-full">
        <div className="flex justify-center border-b border-gray-300 dark:border-gray-700 mb-6">
          <button
            onClick={() => setActiveTab("login")}
            className={`tab-button ${
              activeTab === "login" ? "tab-active" : "tab-inactive"
            }`}
          >
            {t("nav.login")}
          </button>
          <button
            onClick={() => setActiveTab("register")}
            className={`tab-button ${
              activeTab === "register" ? "tab-active" : "tab-inactive"
            }`}
          >
            {t("nav.register")}
          </button>
          <button
            onClick={() => setActiveTab("token")}
            className={`tab-button ${
              activeTab === "token" ? "tab-active" : "tab-inactive"
            }`}
          >
            {t("nav.viewToken")}
          </button>
        </div>

        <div className="card p-8">
          {activeTab === "login" && <Login />}
          {activeTab === "register" && <Register />}
          {activeTab === "token" && <ViewToken />}
        </div>
      </div>
    </div>
  );
}
