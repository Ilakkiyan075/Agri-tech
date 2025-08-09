import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Upload, Camera, Leaf, AlertTriangle, CheckCircle, ShoppingCart, Download, ArrowLeft, Languages, ExternalLink } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import diseaseImage from '@/assets/disease-sample.jpg';

interface ProductPrice {
  platform: string;
  price: number;
  url: string;
  availability: string;
}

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
    prices: ProductPrice[];
  }>;
}

const CropAnalysis = () => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [diagnosis, setDiagnosis] = useState<DiagnosisResult | null>(null);
  const [isTranslating, setIsTranslating] = useState<{[key: string]: boolean}>({});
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

  const handleVideoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('video/')) {
      setSelectedImage(file);
      // For video, we'll show a video preview or placeholder
      const videoURL = URL.createObjectURL(file);
      setImagePreview(videoURL);
    }
  };

  const analyzeCrop = async () => {
    if (!selectedImage) {
      toast({
        title: "No file selected",
        description: "Please upload an image or video of your crop to analyze.",
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);
    
    // Simulate AI analysis delay
    setTimeout(() => {
      // Mock diagnosis result with INR prices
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
            prices: [
              { platform: "Amazon", price: 1099, url: "https://amazon.in", availability: "In Stock" },
              { platform: "Flipkart", price: 1149, url: "https://flipkart.com", availability: "In Stock" },
              { platform: "BigBasket", price: 1079, url: "https://bigbasket.com", availability: "Limited Stock" }
            ]
          },
          {
            name: "Chlorothalonil Spray",
            activeIngredient: "Chlorothalonil",
            manufacturer: "Ortho",
            prices: [
              { platform: "Amazon", price: 1549, url: "https://amazon.in", availability: "In Stock" },
              { platform: "Flipkart", price: 1599, url: "https://flipkart.com", availability: "In Stock" },
              { platform: "Grofers", price: 1529, url: "https://grofers.com", availability: "In Stock" }
            ]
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

  const handleTranslate = async (section: string) => {
    setIsTranslating(prev => ({ ...prev, [section]: true }));
    
    // Simulate translation delay
    setTimeout(() => {
      setIsTranslating(prev => ({ ...prev, [section]: false }));
      toast({
        title: "Translation Complete",
        description: `${section} has been translated to Hindi`,
      });
    }, 2000);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'mild': return 'bg-success';
      case 'moderate': return 'bg-warning';
      case 'severe': return 'bg-destructive';
      default: return 'bg-muted';
    }
  };

  const formatPrice = (price: number) => `₹${price.toLocaleString('en-IN')}`;

  const getBestPrice = (prices: ProductPrice[]) => {
    return prices.reduce((min, current) => current.price < min.price ? current : min);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-agricultural text-agricultural-foreground py-4 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/')}
            className="text-agricultural-foreground hover:bg-agricultural-foreground/10"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
          <div className="flex items-center gap-2">
            <Leaf className="h-6 w-6" />
            <span className="text-xl font-bold">CropGuard AI</span>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto p-6 space-y-8">
        {/* Upload Section */}
        <Card className="border-2 border-dashed border-agricultural-light bg-gradient-to-br from-card to-agricultural-light/10">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2 text-agricultural">
              <Camera className="h-6 w-6" />
              Upload Crop Image or Video
            </CardTitle>
            <CardDescription>
              Take a clear photo/video of affected leaves or upload existing files for AI-powered disease detection
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col items-center space-y-4">
              <div className="grid grid-cols-2 gap-4 w-full">
                <div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                  />
                  <label
                    htmlFor="image-upload"
                    className="cursor-pointer flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-agricultural/30 rounded-lg hover:border-agricultural/50 transition-colors bg-agricultural-light/20 hover:bg-agricultural-light/30"
                  >
                    <Upload className="h-8 w-8 text-agricultural/60 mb-2" />
                    <span className="text-agricultural/80 font-medium text-sm">Upload Image</span>
                  </label>
                </div>
                
                <div>
                  <input
                    type="file"
                    accept="video/*"
                    onChange={handleVideoUpload}
                    className="hidden"
                    id="video-upload"
                  />
                  <label
                    htmlFor="video-upload"
                    className="cursor-pointer flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-agricultural/30 rounded-lg hover:border-agricultural/50 transition-colors bg-agricultural-light/20 hover:bg-agricultural-light/30"
                  >
                    <Camera className="h-8 w-8 text-agricultural/60 mb-2" />
                    <span className="text-agricultural/80 font-medium text-sm">Upload Video</span>
                  </label>
                </div>
              </div>

              {imagePreview && (
                <div className="w-full max-w-md">
                  {selectedImage?.type.startsWith('video/') ? (
                    <video
                      src={imagePreview}
                      controls
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  ) : (
                    <img
                      src={imagePreview}
                      alt="Uploaded crop"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  )}
                </div>
              )}
              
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
                  <div className="flex items-center gap-2">
                    <Badge className={`${getSeverityColor(diagnosis.severity)} text-white`}>
                      {diagnosis.severity} severity
                    </Badge>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleTranslate('Diagnosis Results')}
                      disabled={isTranslating['Diagnosis Results']}
                      className="border-agricultural text-agricultural hover:bg-agricultural-light"
                    >
                      <Languages className="h-4 w-4 mr-1" />
                      {isTranslating['Diagnosis Results'] ? 'Translating...' : 'Translate'}
                    </Button>
                  </div>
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
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2 text-success">
                      <Leaf className="h-5 w-5" />
                      Natural Solutions
                    </CardTitle>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleTranslate('Natural Solutions')}
                      disabled={isTranslating['Natural Solutions']}
                      className="border-success text-success hover:bg-success/10"
                    >
                      <Languages className="h-4 w-4 mr-1" />
                      {isTranslating['Natural Solutions'] ? 'Translating...' : 'Translate'}
                    </Button>
                  </div>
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
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2 text-warning">
                      <ShoppingCart className="h-5 w-5" />
                      Commercial Products
                    </CardTitle>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleTranslate('Commercial Products')}
                      disabled={isTranslating['Commercial Products']}
                      className="border-warning text-warning hover:bg-warning/10"
                    >
                      <Languages className="h-4 w-4 mr-1" />
                      {isTranslating['Commercial Products'] ? 'Translating...' : 'Translate'}
                    </Button>
                  </div>
                  <CardDescription>Proven chemical treatments with price comparison</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {diagnosis.chemicalSolutions.map((solution, index) => {
                    const bestPrice = getBestPrice(solution.prices);
                    return (
                      <div key={index} className="p-4 rounded-lg bg-earth-light/30 border border-earth-light">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h4 className="font-semibold text-earth">{solution.name}</h4>
                            <div className="space-y-1 text-sm text-muted-foreground">
                              <p>Active: {solution.activeIngredient}</p>
                              <p>Manufacturer: {solution.manufacturer}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">Best Price</p>
                            <p className="font-bold text-agricultural text-lg">{formatPrice(bestPrice.price)}</p>
                            <p className="text-xs text-success">{bestPrice.platform}</p>
                          </div>
                        </div>
                        
                        {/* Price Comparison */}
                        <div className="space-y-2 mb-3">
                          <h5 className="text-sm font-medium text-earth">Price Comparison:</h5>
                          <div className="grid grid-cols-1 gap-2">
                            {solution.prices.map((price, priceIndex) => (
                              <div key={priceIndex} className="flex justify-between items-center p-2 bg-white/50 rounded text-xs">
                                <div className="flex items-center gap-2">
                                  <span className="font-medium">{price.platform}</span>
                                  <span className={`px-2 py-1 rounded text-xs ${
                                    price.availability === 'In Stock' ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'
                                  }`}>
                                    {price.availability}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="font-bold">{formatPrice(price.price)}</span>
                                  <Button 
                                    size="sm" 
                                    variant="outline"
                                    className="h-6 px-2 text-xs"
                                    onClick={() => window.open(price.url, '_blank')}
                                  >
                                    <ExternalLink className="h-3 w-3 mr-1" />
                                    Buy
                                  </Button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <Button 
                          className="w-full bg-earth hover:bg-earth/90 text-white"
                          onClick={() => window.open(bestPrice.url, '_blank')}
                        >
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          Buy Best Price - {formatPrice(bestPrice.price)}
                        </Button>
                      </div>
                    );
                  })}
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
    </div>
  );
};

export default CropAnalysis;