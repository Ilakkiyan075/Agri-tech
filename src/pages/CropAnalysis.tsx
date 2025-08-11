import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Upload, Camera, Video, Leaf, ShoppingCart, Download, AlertTriangle, CheckCircle, Globe, ArrowLeft } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from 'react-router-dom';
import { supabase } from "@/integrations/supabase/client";

interface DiagnosisResult {
  disease: string;
  confidence: number;
  severity: 'Low' | 'Medium' | 'High';
  crop_type: string;
  symptoms: string[];
  description: string;
  natural_treatments: {
    id: string;
    treatment_name: string;
    ingredients: string[];
    instructions: string;
    effectiveness_rating: number;
    application_frequency: string;
  }[];
  commercial_products: {
    id: string;
    product_name: string;
    brand: string;
    price_inr: number;
    volume_size: string;
    effectiveness_rating: number;
    amazon_link: string;
    flipkart_link: string;
    bigbasket_link: string;
  }[];
}

const CropAnalysis = () => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [diagnosis, setDiagnosis] = useState<DiagnosisResult | null>(null);
  const [translatedSections, setTranslatedSections] = useState<{[key: string]: string}>({});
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

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };

  const analyzeCrop = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    
    try {
      // Convert image to base64
      const imageBase64 = await fileToBase64(selectedImage);
      
      // Call the edge function for disease detection
      const { data, error } = await supabase.functions.invoke('crop-disease-detection', {
        body: { imageBase64 }
      });

      if (error) {
        throw new Error(error.message);
      }

      const diagnosisResult: DiagnosisResult = {
        disease: data.disease,
        confidence: data.confidence,
        severity: data.severity,
        crop_type: data.crop_type,
        symptoms: data.symptoms,
        description: data.description,
        natural_treatments: data.natural_treatments || [],
        commercial_products: data.commercial_products || []
      };

      setDiagnosis(diagnosisResult);
      
      toast({
        title: "Analysis Complete!",
        description: `Disease detected: ${diagnosisResult.disease} with ${diagnosisResult.confidence}% confidence`,
      });
    } catch (error) {
      console.error('Analysis error:', error);
      toast({
        title: "Analysis Failed",
        description: "Please try again with a different image.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const translateText = async (text: string, targetLanguage: string, sectionKey: string) => {
    try {
      const { data, error } = await supabase.functions.invoke('translate-text', {
        body: { 
          text: text,
          targetLanguage: targetLanguage 
        }
      });

      if (error) {
        throw new Error(error.message);
      }

      setTranslatedSections(prev => ({
        ...prev,
        [sectionKey]: data.translatedText
      }));

      toast({
        title: "Translation Complete!",
        description: `Text translated to ${targetLanguage}`,
      });
    } catch (error) {
      console.error('Translation error:', error);
      toast({
        title: "Translation Failed",
        description: "Please try again.",
        variant: "destructive",
      });
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Low': return 'bg-green-500';
      case 'Medium': return 'bg-yellow-500';
      case 'High': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getSeverityVariant = (severity: string) => {
    switch (severity) {
      case 'Low': return 'default';
      case 'Medium': return 'secondary';
      case 'High': return 'destructive';
      default: return 'outline';
    }
  };

  const downloadReport = () => {
    if (!diagnosis) return;
    
    const reportContent = `
Crop Disease Analysis Report
==========================

Disease: ${diagnosis.disease}
Confidence: ${diagnosis.confidence}%
Severity: ${diagnosis.severity}
Crop Type: ${diagnosis.crop_type}

Description:
${diagnosis.description}

Symptoms:
${diagnosis.symptoms.map(s => `• ${s}`).join('\n')}

Natural Treatments:
${diagnosis.natural_treatments.map(t => `
• ${t.treatment_name}
  Ingredients: ${t.ingredients?.join(', ') || 'Not specified'}
  Instructions: ${t.instructions}
  Frequency: ${t.application_frequency}
`).join('\n')}

Commercial Products:
${diagnosis.commercial_products.map(p => `
• ${p.product_name} by ${p.brand}
  Price: ₹${p.price_inr}
  Volume: ${p.volume_size}
  Rating: ${p.effectiveness_rating}/5
`).join('\n')}
    `;

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `crop-analysis-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-4 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/')}
            className="text-primary-foreground hover:bg-primary-foreground/10"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
          <div className="flex items-center gap-2">
            <Leaf className="h-6 w-6" />
            <span className="text-xl font-bold">Greencare AI</span>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto p-6 space-y-8">
        {/* Upload Section */}
        <Card className="border-2 border-dashed">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2">
              <Camera className="h-6 w-6" />
              Upload Crop Image or Video
            </CardTitle>
            <CardDescription>
              Take a clear photo or video of affected leaves for AI-powered disease detection
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col items-center space-y-4">
              <div className="w-full max-w-md mx-auto">
                <input
                  type="file"
                  accept="image/*,video/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="cursor-pointer flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-muted-foreground/30 rounded-lg hover:border-primary/50 transition-colors bg-muted/20"
                >
                  <Upload className="h-12 w-12 text-muted-foreground mb-3" />
                  <span className="text-muted-foreground font-medium text-base">Upload Image/Video</span>
                  <span className="text-muted-foreground/70 text-sm mt-1">Drag & drop or click to browse</span>
                </label>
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
                className="px-8 py-3"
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
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-6 w-6" />
                    Diagnosis Results
                  </CardTitle>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => translateText(
                        `Disease: ${diagnosis.disease}, Description: ${diagnosis.description}`, 
                        'Tamil', 
                        'disease'
                      )}
                    >
                      <Globe className="w-4 h-4 mr-2" />
                      Tamil
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => translateText(
                        `Disease: ${diagnosis.disease}, Description: ${diagnosis.description}`, 
                        'Hindi', 
                        'disease'
                      )}
                    >
                      <Globe className="w-4 h-4 mr-2" />
                      Hindi
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-semibold text-destructive mb-2">
                        Disease Detected: {translatedSections['disease'] || diagnosis.disease}
                      </h3>
                      <div className="flex gap-2 mb-4">
                        <Badge variant="outline">
                          Confidence: {diagnosis.confidence}%
                        </Badge>
                        <Badge variant={getSeverityVariant(diagnosis.severity)}>
                          Severity: {diagnosis.severity}
                        </Badge>
                        <Badge variant="outline">
                          Crop: {diagnosis.crop_type}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="bg-muted p-4 rounded-lg">
                    <h4 className="font-medium mb-2">Description:</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      {translatedSections['description'] || diagnosis.description}
                    </p>
                    <h4 className="font-medium mb-2">Symptoms Identified:</h4>
                    <ul className="list-disc list-inside space-y-1">
                      {diagnosis.symptoms.map((symptom, index) => (
                        <li key={index} className="text-sm text-muted-foreground">{symptom}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Natural Solutions */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-medium">Natural Solutions</h4>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => translateText(
                        diagnosis.natural_treatments.map(t => 
                          `${t.treatment_name}: ${t.instructions}`
                        ).join('\n'), 
                        'Tamil', 
                        'natural_solutions'
                      )}
                    >
                      <Globe className="w-4 h-4 mr-2" />
                      Tamil
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => translateText(
                        diagnosis.natural_treatments.map(t => 
                          `${t.treatment_name}: ${t.instructions}`
                        ).join('\n'), 
                        'Hindi', 
                        'natural_solutions'
                      )}
                    >
                      <Globe className="w-4 h-4 mr-2" />
                      Hindi
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {diagnosis.natural_treatments.length > 0 ? diagnosis.natural_treatments.map((treatment, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h5 className="font-medium">{treatment.treatment_name}</h5>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <CheckCircle 
                              key={i} 
                              className={`w-4 h-4 ${i < treatment.effectiveness_rating ? 'text-green-500' : 'text-gray-300'}`} 
                            />
                          ))}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div>
                          <span className="font-medium text-sm">Ingredients: </span>
                          <span className="text-sm text-muted-foreground">{treatment.ingredients?.join(', ') || 'Not specified'}</span>
                        </div>
                        <div>
                          <span className="font-medium text-sm">Instructions: </span>
                          <span className="text-sm text-muted-foreground">
                            {translatedSections['natural_solutions']?.includes(treatment.treatment_name) ? 
                              translatedSections['natural_solutions'] : treatment.instructions}
                          </span>
                        </div>
                        <div>
                          <span className="font-medium text-sm">Frequency: </span>
                          <span className="text-sm text-muted-foreground">{treatment.application_frequency}</span>
                        </div>
                      </div>
                    </div>
                  )) : (
                    <p className="text-sm text-muted-foreground">No natural treatments available for this disease.</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Commercial Products */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-medium">Commercial Products</h4>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => translateText(
                        diagnosis.commercial_products.map(p => 
                          `${p.product_name} by ${p.brand} - ₹${p.price_inr}`
                        ).join('\n'), 
                        'Tamil', 
                        'commercial_products'
                      )}
                    >
                      <Globe className="w-4 h-4 mr-2" />
                      Tamil
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => translateText(
                        diagnosis.commercial_products.map(p => 
                          `${p.product_name} by ${p.brand} - ₹${p.price_inr}`
                        ).join('\n'), 
                        'Hindi', 
                        'commercial_products'
                      )}
                    >
                      <Globe className="w-4 h-4 mr-2" />
                      Hindi
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {diagnosis.commercial_products.length > 0 ? diagnosis.commercial_products.map((product, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h5 className="font-medium">
                            {translatedSections['commercial_products']?.includes(product.product_name) ? 
                              translatedSections['commercial_products'].split('\n')[index] : product.product_name}
                          </h5>
                          <p className="text-sm text-muted-foreground">by {product.brand}</p>
                          <p className="text-xs text-muted-foreground">{product.volume_size}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-primary">₹{product.price_inr}</div>
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <CheckCircle 
                                key={i} 
                                className={`w-4 h-4 ${i < product.effectiveness_rating ? 'text-green-500' : 'text-gray-300'}`} 
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <Button size="sm" variant="outline" asChild className="flex-1">
                          <a href={product.amazon_link} target="_blank" rel="noopener noreferrer">
                            <ShoppingCart className="w-4 h-4 mr-2" />
                            Amazon
                          </a>
                        </Button>
                        <Button size="sm" variant="outline" asChild className="flex-1">
                          <a href={product.flipkart_link} target="_blank" rel="noopener noreferrer">
                            <ShoppingCart className="w-4 h-4 mr-2" />
                            Flipkart
                          </a>
                        </Button>
                        <Button size="sm" variant="outline" asChild className="flex-1">
                          <a href={product.bigbasket_link} target="_blank" rel="noopener noreferrer">
                            <ShoppingCart className="w-4 h-4 mr-2" />
                            BigBasket
                          </a>
                        </Button>
                      </div>
                    </div>
                  )) : (
                    <p className="text-sm text-muted-foreground">No commercial products available for this disease.</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Download Report */}
            <div className="flex justify-center">
              <Button onClick={downloadReport} variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Download Analysis Report
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CropAnalysis;