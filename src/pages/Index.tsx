import HeroSection from "@/components/HeroSection";
import FileUpload from "@/components/FileUpload";
import AnalysisResults from "@/components/AnalysisResults";
import ChatBot from "@/components/ChatBot";

const Index = () => {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <FileUpload />
      <AnalysisResults />
      <ChatBot />
    </main>
  );
};

export default Index;
