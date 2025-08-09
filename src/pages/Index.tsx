import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import CropAnalyzer from '@/components/CropAnalyzer';
import { Leaf, Shield, Zap, Users, ChevronRight, Camera, Brain, TrendingUp } from 'lucide-react';
import heroBackground from '@/assets/hero-background.jpg';

const Index = () => {
  const [showAnalyzer, setShowAnalyzer] = React.useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section 
        className="relative py-24 px-6 overflow-hidden bg-gradient-to-br from-agricultural to-accent"
        style={{
          backgroundImage: `linear-gradient(rgba(34, 102, 68, 0.85), rgba(120, 180, 83, 0.85)), url(${heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6 text-white/90 text-sm">
            <Brain className="h-4 w-4" />
            AI-Powered Agricultural Intelligence
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Protect Your Crops with
            <span className="block bg-gradient-to-r from-white to-accent-foreground bg-clip-text text-transparent">
              Smart Detection
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Advanced AI technology identifies crop diseases instantly and provides expert treatment recommendations to maximize your harvest
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg"
              onClick={() => setShowAnalyzer(true)}
              className="bg-white text-agricultural hover:bg-white/90 font-semibold px-8 py-4 text-lg shadow-lg"
            >
              <Camera className="mr-2 h-5 w-5" />
              Start Crop Analysis
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
            
            <Button 
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm font-semibold px-8 py-4 text-lg"
            >
              Watch Demo
            </Button>
          </div>
          
          <div className="flex items-center justify-center gap-8 mt-12 text-white/80 text-sm">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              <span>99.2% Accuracy</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4" />
              <span>Instant Results</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>Trusted by 10K+ Farmers</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      {showAnalyzer ? (
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <Button 
                variant="ghost" 
                onClick={() => setShowAnalyzer(false)}
                className="mb-6 text-agricultural hover:bg-agricultural-light"
              >
                ← Back to Home
              </Button>
              <h2 className="text-3xl md:text-4xl font-bold text-agricultural mb-4">
                Crop Disease Detection
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Upload an image of your crop and get instant AI-powered analysis with personalized treatment recommendations
              </p>
            </div>
            <CropAnalyzer />
          </div>
        </section>
      ) : (
        <>
          {/* Features Section */}
          <section className="py-20 px-6 bg-agricultural-light/10">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-agricultural mb-4">
                  How It Works
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Three simple steps to protect your crops and maximize your yield
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                <Card className="shadow-card bg-gradient-to-br from-card to-agricultural-light/5 border-agricultural-light/20">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-agricultural to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                      <Camera className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-agricultural">1. Capture Image</CardTitle>
                    <CardDescription>
                      Take a clear photo of affected plant parts using your smartphone or upload existing images
                    </CardDescription>
                  </CardHeader>
                </Card>

                <Card className="shadow-card bg-gradient-to-br from-card to-agricultural-light/5 border-agricultural-light/20">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-agricultural to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                      <Brain className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-agricultural">2. AI Analysis</CardTitle>
                    <CardDescription>
                      Our advanced neural networks analyze your image and identify diseases with 99.2% accuracy
                    </CardDescription>
                  </CardHeader>
                </Card>

                <Card className="shadow-card bg-gradient-to-br from-card to-agricultural-light/5 border-agricultural-light/20">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-agricultural to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                      <Leaf className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-agricultural">3. Get Treatment</CardTitle>
                    <CardDescription>
                      Receive personalized treatment plans with both organic and commercial solutions
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>
          </section>

          {/* Benefits Section */}
          <section className="py-20 px-6">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-agricultural mb-6">
                    Why Choose Our Platform?
                  </h2>
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <TrendingUp className="h-6 w-6 text-success" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-agricultural mb-2">Increase Yield by 35%</h3>
                        <p className="text-muted-foreground">Early disease detection and proper treatment lead to significantly higher crop yields</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-4">
                      <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Shield className="h-6 w-6 text-warning" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-agricultural mb-2">Prevent Crop Loss</h3>
                        <p className="text-muted-foreground">Identify diseases before they spread, saving your entire harvest from devastation</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-4">
                      <div className="w-12 h-12 bg-agricultural/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Zap className="h-6 w-6 text-agricultural" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-agricultural mb-2">Instant Expert Advice</h3>
                        <p className="text-muted-foreground">Get professional agricultural consultation available 24/7 at your fingertips</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="lg:pl-12">
                  <Card className="shadow-agricultural border-agricultural-light bg-gradient-to-br from-card to-agricultural-light/5">
                    <CardHeader>
                      <CardTitle className="text-agricultural">Ready to Protect Your Crops?</CardTitle>
                      <CardDescription>
                        Join thousands of farmers who trust our AI-powered platform for crop health management
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button 
                        onClick={() => setShowAnalyzer(true)}
                        className="w-full bg-gradient-to-r from-agricultural to-accent hover:opacity-90 text-white font-semibold py-3"
                      >
                        <Camera className="mr-2 h-5 w-5" />
                        Start Free Analysis
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Footer */}
      <footer className="bg-agricultural text-agricultural-foreground py-12 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Leaf className="h-6 w-6" />
            <span className="text-xl font-bold">CropGuard AI</span>
          </div>
          <p className="text-agricultural-foreground/80 mb-6">
            Empowering farmers with intelligent crop protection technology
          </p>
          <div className="text-sm text-agricultural-foreground/60">
            © 2024 CropGuard AI. Protecting crops, securing futures.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;