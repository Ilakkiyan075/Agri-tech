import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Leaf, Target, Users, TrendingUp, Award, Heart, Lightbulb, Globe, ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const mission = [
  {
    icon: <Target className="h-8 w-8 text-green-600" />,
    title: "Our Mission",
    description: "To empower every Indian farmer with cutting-edge technology and data-driven insights, enabling them to make informed decisions and achieve sustainable prosperity."
  },
  {
    icon: <Lightbulb className="h-8 w-8 text-green-600" />,
    title: "Our Vision",
    description: "A future where technology and traditional farming wisdom work hand-in-hand to create a thriving, sustainable agricultural ecosystem across India."
  },
  {
    icon: <Heart className="h-8 w-8 text-green-600" />,
    title: "Our Commitment",
    description: "We are dedicated to making advanced agricultural technology accessible, affordable, and practical for farmers of all scales across rural and urban India."
  }
];

const features = [
  {
    icon: <TrendingUp className="h-6 w-6" />,
    title: "Real-Time Market Intelligence",
    description: "Access live crop prices from e-NAM, track market trends, and make data-driven selling decisions to maximize your profits."
  },
  {
    icon: <Leaf className="h-6 w-6" />,
    title: "Latest Agricultural News",
    description: "Stay informed with curated news on farming innovations, government schemes, sustainable practices, and climate-resilient techniques."
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: "AI-Powered Insights",
    description: "Leverage artificial intelligence to get personalized recommendations for crop selection, pest management, and yield optimization."
  },
  {
    icon: <Globe className="h-6 w-6" />,
    title: "Sustainable Farming",
    description: "Promote eco-friendly practices with guidance on organic farming, water conservation, and climate-smart agriculture."
  }
];

const impact = [
  { number: "10,000+", label: "Active Farmers", description: "Using our platform daily" },
  { number: "500+", label: "Daily Updates", description: "Market prices & news" },
  { number: "50+", label: "Crop Varieties", description: "Tracked in real-time" },
  { number: "24/7", label: "Support", description: "Always available" }
];

const values = [
  {
    title: "Farmer-Centric Design",
    description: "Every feature is built with farmers' real-world needs in mind, ensuring simplicity and practical value.",
    icon: <Users className="h-5 w-5" />
  },
  {
    title: "Data Accuracy",
    description: "We prioritize reliable, verified information from trusted sources like e-NAM and government databases.",
    icon: <CheckCircle2 className="h-5 w-5" />
  },
  {
    title: "Continuous Innovation",
    description: "We constantly evolve our platform with new features based on farmer feedback and technological advances.",
    icon: <Lightbulb className="h-5 w-5" />
  },
  {
    title: "Sustainability Focus",
    description: "Promoting practices that protect the environment while ensuring long-term agricultural productivity.",
    icon: <Leaf className="h-5 w-5" />
  }
];

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 px-6 bg-gradient-to-br from-green-600 via-green-700 to-green-800 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzBoLTEydjEyaDEyVjMwem0wLTEyaC0xMnYxMmgxMlYxOHptMTIgMTJoLTEydjEyaDEyVjMwem0wLTEyaC0xMnYxMmgxMlYxOHptLTI0IDI0aC0xMnYxMmgxMlY0MnptMTIgMGgtMTJ2MTJoMTJWNDJ6bTEyIDBoLTEydjEyaDEyVjQyem0tMjQtMTJoLTEydjEyaDEyVjMweiIvPjwvZz48L2c+PC9zdmc+')]"></div>
        </div>

        <div className="relative max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <Leaf className="h-5 w-5 text-green-300" />
            <span className="text-white/90 text-sm font-medium">About Crop-Scout</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Transforming Indian Agriculture<br />
            <span className="text-green-300">One Farm at a Time</span>
          </h1>

          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Crop-Scout is more than a platform—it's a movement to bring the power of technology
            to every farmer in India, helping them thrive in an ever-changing agricultural landscape.
          </p>
        </div>
      </section>

      {/* Mission, Vision, Commitment */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {mission.map((item, index) => (
              <Card key={index} className="border-t-4 border-t-green-600 hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="mb-6">
                    {item.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What We Offer</h2>
            <div className="w-20 h-1 bg-green-600 mx-auto mb-4"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive tools and resources to support modern, sustainable farming
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 group">
                <CardContent className="p-8 flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-600 transition-colors">
                      <div className="text-green-600 group-hover:text-white transition-colors">
                        {feature.icon}
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>


      {/* Our Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <div className="w-20 h-1 bg-green-600 mx-auto mb-4"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6 flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <div className="text-green-600">
                        {value.icon}
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{value.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Award className="h-16 w-16 text-green-600 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Join the Crop-Scout Community
          </h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Be part of the agricultural revolution. Access real-time market data, stay updated with the latest
            farming news, and make smarter decisions for your farm.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild className="bg-green-600 hover:bg-green-700 px-8 py-6 text-lg font-semibold">
              <Link to="/crop-market">
                Explore Crop Market <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="border-green-600 text-green-600 hover:bg-green-50 px-8 py-6 text-lg font-semibold">
              <Link to="/agnews">
                Read Latest News
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
