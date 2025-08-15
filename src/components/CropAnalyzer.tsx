import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Upload, Camera, Leaf, AlertTriangle, CheckCircle, ShoppingCart, Download, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import diseaseImage from '@/assets/disease-sample.jpg';

interface DiagnosisResult {
  disease: string;
  confidence: number;
  severity: 'mild' | 'moderate' | 'severe';
  pathogen: string;
  symptoms: string[];
  naturalRemedies: Array<{
    name: string;
    ingredients: string[];
    instructions: string;
  }>;
  chemicalSolutions: Array<{
    name: string;
    activeIngredient: string;
    manufacturer: string;
    price: string;
  }>;
}

const CropAnalyzer = () => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [diagnosis, setDiagnosis] = useState<DiagnosisResult | null>(null);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeCrop = async () => {
    if (!selectedImage) {
      toast({
        title: "No image selected",
        description: "Please upload an image of your crop to analyze.",
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);
    
    // Simulate AI analysis delay
    setTimeout(() => {
      // Mock diagnosis result
      const mockDiagnosis: DiagnosisResult = {
        disease: "Early Blight (Alternaria solani)",
        confidence: 92,
        severity: "moderate",
        pathogen: "Alternaria solani",
        symptoms: [
          "Brown spots with concentric rings on leaves",
          "Yellowing around affected areas",
          "Premature leaf drop",
          "Reduced fruit quality"
        ],
        naturalRemedies: [
          {
            name: "Baking Soda Spray",
            ingredients: ["1 tsp baking soda", "1 quart water", "2-3 drops dish soap"],
            instructions: "Mix ingredients and spray on affected areas every 7-10 days. Apply in early morning or evening."
          },
          {
            name: "Neem Oil Treatment",
            ingredients: ["2 tbsp neem oil", "1 tsp mild soap", "1 quart water"],
            instructions: "Combine ingredients and spray thoroughly on all plant surfaces. Repeat every 7 days."
          }
        ],
        chemicalSolutions: [
          {
            name: "Copper Fungicide",
            activeIngredient: "Copper sulfate",
            manufacturer: "Bonide",
            price: "$12.99"
          },
          {
            name: "Chlorothalonil Spray",
            activeIngredient: "Chlorothalonil",
            manufacturer: "Ortho",
            price: "$18.49"
          }
        ]
      };
      
      setDiagnosis(mockDiagnosis);
      setIsAnalyzing(false);
      
      toast({
        title: "Analysis Complete",
        description: "Your crop has been successfully analyzed!",
      });
    }, 3000);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'mild': return 'bg-success';
      case 'moderate': return 'bg-warning';
      case 'severe': return 'bg-destructive';
      default: return 'bg-muted';
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      {/* Header with logo and back button */}
      <div className="flex items-center justify-between mb-6">
        <Button 
          variant="outline" 
          onClick={() => navigate('/')}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Button>
        <div className="flex items-center gap-2">
          <Leaf className="h-6 w-6 text-agricultural" />
          <span className="text-xl font-bold text-agricultural">GreenCare AI</span>
        </div>
      </div>
      {/* Upload Section */}
      <Card className="border-2 border-dashed border-agricultural-light bg-gradient-to-br from-card to-agricultural-light/10">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2 text-agricultural">
            <Camera className="h-6 w-6" />
            Upload Crop Image
          </CardTitle>
          <CardDescription>
            Take a clear photo of affected leaves or upload an existing image for AI-powered disease detection
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col items-center space-y-4">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
              id="image-upload"
            />
            <label
              htmlFor="image-upload"
              className="cursor-pointer flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-agricultural/30 rounded-lg hover:border-agricultural/50 transition-colors bg-agricultural-light/20 hover:bg-agricultural-light/30"
            >
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Uploaded crop"
                  className="h-full w-full object-cover rounded-lg"
                />
              ) : (
                <>
                  <Upload className="h-12 w-12 text-agricultural/60 mb-2" />
                  <span className="text-agricultural/80 font-medium">Click to upload image</span>
                  <span className="text-muted-foreground text-sm">or drag and drop</span>
                </>
              )}
            </label>
            
            <Button 
              onClick={analyzeCrop}
              disabled={!selectedImage || isAnalyzing}
              className="bg-gradient-to-r from-agricultural to-accent hover:opacity-90 text-agricultural-foreground font-semibold px-8 py-3 shadow-agricultural"
            >
              {isAnalyzing ? (
                <>
                  <Leaf className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Leaf className="mr-2 h-4 w-4" />
                  Analyze Crop
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Diagnosis Results */}
      {diagnosis && (
        <div className="space-y-6">
          <Card className="shadow-card bg-gradient-to-br from-card to-agricultural-light/5">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-agricultural">
                  <AlertTriangle className="h-6 w-6" />
                  Diagnosis Results
                </CardTitle>
                <Badge className={`${getSeverityColor(diagnosis.severity)} text-white`}>
                  {diagnosis.severity} severity
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-agricultural mb-2">Disease Identified</h3>
                  <p className="text-lg font-medium">{diagnosis.disease}</p>
                  <p className="text-muted-foreground">Confidence: {diagnosis.confidence}%</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Causal Agent: <span className="font-medium">{diagnosis.pathogen}</span>
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-agricultural mb-2">Key Symptoms</h3>
                  <ul className="space-y-1">
                    {diagnosis.symptoms.map((symptom, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                        {symptom}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Treatment Recommendations */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Natural Remedies */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-success">
                  <Leaf className="h-5 w-5" />
                  Natural Solutions
                </CardTitle>
                <CardDescription>Organic and sustainable treatment options</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {diagnosis.naturalRemedies.map((remedy, index) => (
                  <div key={index} className="p-4 rounded-lg bg-agricultural-light/20 border border-agricultural-light">
                    <h4 className="font-semibold text-agricultural mb-2">{remedy.name}</h4>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="font-medium">Ingredients: </span>
                        {remedy.ingredients.join(', ')}
                      </div>
                      <div>
                        <span className="font-medium">Instructions: </span>
                        {remedy.instructions}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Chemical Solutions */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-warning">
                  <ShoppingCart className="h-5 w-5" />
                  Commercial Products
                </CardTitle>
                <CardDescription>Proven chemical treatments for severe cases</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {diagnosis.chemicalSolutions.map((solution, index) => (
                  <div key={index} className="p-4 rounded-lg bg-earth-light/30 border border-earth-light">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-earth">{solution.name}</h4>
                      <span className="font-bold text-agricultural">{solution.price}</span>
                    </div>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p>Active: {solution.activeIngredient}</p>
                      <p>Manufacturer: {solution.manufacturer}</p>
                    </div>
                    <Button 
                      size="sm" 
                      className="mt-3 bg-earth hover:bg-earth/90 text-white"
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Buy Now
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Download Report */}
          <Card className="shadow-card">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-agricultural">Diagnostic Report</h3>
                  <p className="text-muted-foreground text-sm">Download a comprehensive PDF report for your records</p>
                </div>
                <Button variant="outline" className="border-agricultural text-agricultural hover:bg-agricultural-light">
                  <Download className="h-4 w-4 mr-2" />
                  Download Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default CropAnalyzer;