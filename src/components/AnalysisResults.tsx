import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, AlertTriangle, Info, Download, Heart, Activity } from "lucide-react";

const AnalysisResults = () => {
  // Mock analysis data for demonstration
  const mockResults = {
    overallHealth: 78,
    primaryDiagnosis: "Mild Hypertension",
    confidence: 92,
    riskLevel: "Low",
    findings: [
      {
        category: "Blood Pressure",
        status: "elevated",
        value: "145/90 mmHg",
        normal: "120/80 mmHg",
        description: "Slightly elevated blood pressure indicating stage 1 hypertension"
      },
      {
        category: "Cholesterol",
        status: "normal",
        value: "185 mg/dl",
        normal: "<200 mg/dl",
        description: "Cholesterol levels are within normal range"
      },
      {
        category: "Blood Sugar",
        status: "normal",
        value: "95 mg/dl",
        normal: "70-100 mg/dl",
        description: "Fasting glucose levels are normal"
      }
    ],
    recommendations: [
      "Reduce sodium intake to less than 2300mg per day",
      "Increase physical activity to 150 minutes of moderate exercise per week",
      "Monitor blood pressure regularly at home",
      "Schedule follow-up appointment in 3 months",
      "Consider DASH diet for blood pressure management"
    ]
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "normal":
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case "elevated":
        return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      case "high":
        return <AlertTriangle className="w-5 h-5 text-red-600" />;
      default:
        return <Info className="w-5 h-5 text-blue-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal":
        return "bg-green-100 text-green-800";
      case "elevated":
        return "bg-yellow-100 text-yellow-800";
      case "high":
        return "bg-red-100 text-red-800";
      default:
        return "bg-blue-100 text-blue-800";
    }
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Analysis Results</h2>
            <p className="text-xl text-muted-foreground">
              AI-powered analysis of your medical documents
            </p>
          </div>

          {/* Overview Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="p-6 bg-gradient-card shadow-card">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <Badge variant="secondary">{mockResults.overallHealth}%</Badge>
              </div>
              <h3 className="text-lg font-semibold mb-2">Overall Health Score</h3>
              <Progress value={mockResults.overallHealth} className="mb-2" />
              <p className="text-sm text-muted-foreground">Good overall health indicators</p>
            </Card>

            <Card className="p-6 bg-gradient-card shadow-card">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Activity className="w-6 h-6 text-primary" />
                </div>
                <Badge variant="secondary">{mockResults.confidence}%</Badge>
              </div>
              <h3 className="text-lg font-semibold mb-2">AI Confidence</h3>
              <Progress value={mockResults.confidence} className="mb-2" />
              <p className="text-sm text-muted-foreground">High confidence in analysis</p>
            </Card>

            <Card className="p-6 bg-gradient-card shadow-card">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-green-100 rounded-full">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <Badge className={getStatusColor("elevated")}>{mockResults.riskLevel} Risk</Badge>
              </div>
              <h3 className="text-lg font-semibold mb-2">Risk Assessment</h3>
              <p className="text-2xl font-bold text-primary mb-1">{mockResults.primaryDiagnosis}</p>
              <p className="text-sm text-muted-foreground">Primary finding</p>
            </Card>
          </div>

          {/* Detailed Findings */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Medical Findings */}
            <Card className="p-6">
              <h3 className="text-2xl font-semibold mb-6 flex items-center">
                <Activity className="w-6 h-6 mr-2 text-primary" />
                Medical Findings
              </h3>
              <div className="space-y-4">
                {mockResults.findings.map((finding, index) => (
                  <div key={index} className="p-4 bg-muted/50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(finding.status)}
                        <h4 className="font-semibold">{finding.category}</h4>
                      </div>
                      <Badge className={getStatusColor(finding.status)}>
                        {finding.status}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm mb-2">
                      <div>
                        <span className="text-muted-foreground">Your Value:</span>
                        <p className="font-medium">{finding.value}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Normal Range:</span>
                        <p className="font-medium">{finding.normal}</p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{finding.description}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Recommendations */}
            <Card className="p-6">
              <h3 className="text-2xl font-semibold mb-6 flex items-center">
                <CheckCircle className="w-6 h-6 mr-2 text-primary" />
                Treatment Recommendations
              </h3>
              <div className="space-y-3">
                {mockResults.recommendations.map((recommendation, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-secondary/30 rounded-lg">
                    <div className="p-1 bg-primary/20 rounded-full mt-1">
                      <CheckCircle className="w-3 h-3 text-primary" />
                    </div>
                    <p className="text-sm flex-1">{recommendation}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 space-y-3">
                <Button variant="success" className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Download Full Report
                </Button>
                <Button variant="outline" className="w-full">
                  Schedule Follow-up Appointment
                </Button>
              </div>
            </Card>
          </div>

          {/* Disclaimer */}
          <Card className="p-6 mt-8 bg-yellow-50 border-yellow-200">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-6 h-6 text-yellow-600 mt-1" />
              <div>
                <h4 className="font-semibold text-yellow-800 mb-2">Medical Disclaimer</h4>
                <p className="text-sm text-yellow-700">
                  This AI analysis is for informational purposes only and should not replace professional medical advice. 
                  Always consult with qualified healthcare professionals for proper diagnosis and treatment decisions.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AnalysisResults;