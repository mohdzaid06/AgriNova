import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { FeaturesSection } from "./components/FeaturesSection";
import { VoiceAssistantSection } from "./components/VoiceAssistantSection";
import { CallToActionSection } from "./components/CallToActionSection";
import { AnimatedEntrySection } from "./components/AnimatedEntrySection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <VoiceAssistantSection />
      <CallToActionSection />
      <AnimatedEntrySection />
      <Footer />
    </div>
  );
}
