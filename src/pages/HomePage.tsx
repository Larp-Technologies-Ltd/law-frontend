import { useState } from "react";

import AppLayout from "../components/layout/AppLayout";
import Header from "../components/layout/Header";
import Sidebar from "../components/layout/Sidebar";

import LawLibrary from "../features/library/components/LawLibrary";
import AIAssistant from "../features/ai-assistant/components/AIAssistant";
import CountryComparison from "../features/comparison/components/CountryComparison";

type Section = "library" | "ai" | "comparison";

export default function HomePage() {
  const [activeSection, setActiveSection] = useState<Section>("library");

  const renderSection = () => {
    switch (activeSection) {
      case "library":
        return <LawLibrary />;
      case "ai":
        return <AIAssistant />;
      case "comparison":
        return <CountryComparison />;
      default:
        return <LawLibrary />;
    }
  };

  return (
    <AppLayout
      header={<Header />}
      sidebar={
        <Sidebar
          activeItem={activeSection}
          onNavigate={(id) => setActiveSection(id as Section)}
        />
      }
    >
      {renderSection()}
    </AppLayout>
  );
}