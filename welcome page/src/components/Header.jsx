import { useState } from "react";
import { Sprout, Globe } from "lucide-react";

export default function Header() {
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [showLanguages, setShowLanguages] = useState(false);

  const languages = [
    { code: "en", name: "English" },
    { code: "hi", name: "हिंदी" },
    { code: "mr", name: "मराठी" },
    { code: "ta", name: "தமிழ்" },
    { code: "te", name: "తెలుగు" },
    { code: "bn", name: "বাংলা" },
  ];

  return (
    <header className="bg-white/90 backdrop-blur-sm border-b border-green-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="bg-green-600 p-2 rounded-lg">
              <Sprout className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="font-semibold text-gray-900">SasyaYojana</div>
              <div className="text-xs text-gray-500">AI Farm Assistant</div>
            </div>
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setShowLanguages(!showLanguages)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-green-50 transition-colors"
              >
                <Globe className="h-4 w-4 text-green-700" />
                <span className="text-sm text-gray-700 hidden sm:inline">
                  {selectedLanguage}
                </span>
              </button>

              {showLanguages && (
                <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg border border-gray-100 py-1">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setSelectedLanguage(lang.name);
                        setShowLanguages(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-green-50 text-sm text-gray-700"
                    >
                      {lang.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Get Started Button */}
            <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
