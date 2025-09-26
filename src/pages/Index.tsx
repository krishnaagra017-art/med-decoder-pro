import HeroSection from "@/components/HeroSection";
import FileUpload from "@/components/FileUpload";
import AnalysisResults from "@/components/AnalysisResults";

const Index = () => {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <FileUpload />
      <AnalysisResults />
    </main>
  );
};

export default Index;
