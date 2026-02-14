import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight, TrendingUp, Newspaper, Scan, CheckCircle2, Zap, Shield, BarChart3 } from "lucide-react";
import { Link } from "react-router-dom";

const whyChoose = [
  {
    icon: <Zap className="h-6 w-6 text-green-600" />,
    title: "Real-Time Data",
    description: "Live market prices and instant news updates"
  },
  {
    icon: <Shield className="h-6 w-6 text-green-600" />,
    title: "AI-Powered",
    description: "Smart disease detection and crop insights"
  },
  {
    icon: <BarChart3 className="h-6 w-6 text-green-600" />,
    title: "Data-Driven",
    description: "Make informed decisions with analytics"
  },
  {
    icon: <CheckCircle2 className="h-6 w-6 text-green-600" />,
    title: "Trusted Platform",
    description: "Reliable information from verified sources"
  }
];

const faqs = [
  {
    question: "What is Crop-Scout?",
    answer: "Crop-Scout is a comprehensive agricultural technology platform that provides Indian farmers with real-time crop market prices, latest agriculture news, and AI-powered disease detection tools to make informed farming decisions."
  },
  {
    question: "How do I access real-time crop prices?",
    answer: "Simply navigate to the 'Crop Market' section from the home page. You'll get live prices from e-NAM (National Agriculture Market) for various crops across different states and markets in India."
  },
  {
    question: "Is the disease prediction feature accurate?",
    answer: "Our AI-powered disease prediction uses advanced machine learning models trained on thousands of crop images. While highly accurate, we recommend consulting with agricultural experts for critical decisions."
  },
  {
    question: "How often is the agriculture news updated?",
    answer: "Our agriculture news section is updated in real-time, pulling the latest articles about farming technologies, government schemes, and agricultural innovations from trusted sources across India."
  },
  {
    question: "Is Crop-Scout free to use?",
    answer: "Yes! Crop-Scout is completely free for all farmers. Our mission is to make agricultural technology accessible to everyone in the farming community."
  },
  {
    question: "Which crops are covered in the market prices?",
    answer: "We cover 50+ crop varieties including cereals (rice, wheat), pulses (chickpea, lentils), vegetables, fruits, and cash crops. The data is sourced directly from e-NAM for accuracy."
  }
];

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section - Minimal */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Crop-Scout
          </h1>
          <p className="text-xl text-gray-600 mb-16 max-w-2xl mx-auto">
            Smart farming tools for Indian agriculture
          </p>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link to="/crop-market">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardContent className="p-8 text-center">
                  <TrendingUp className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Crop Market</h3>
                  <p className="text-gray-600 mb-4 text-sm">Real-time crop prices and market trends</p>
                  <Button className="bg-green-600 hover:bg-green-700 w-full">
                    View Prices <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </Link>

            <Link to="/agnews">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardContent className="p-8 text-center">
                  <Newspaper className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Agriculture News</h3>
                  <p className="text-gray-600 mb-4 text-sm">Latest farming news and updates</p>
                  <Button className="bg-green-600 hover:bg-green-700 w-full">
                    Read News <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </Link>

            <Link to="/crop-disease">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardContent className="p-8 text-center">
                  <Scan className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Disease Prediction</h3>
                  <p className="text-gray-600 mb-4 text-sm">AI-powered crop disease detection</p>
                  <Button className="bg-green-600 hover:bg-green-700 w-full">
                    Analyze Crop <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Our Agritech */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Why Choose Our Agritech?</h2>
            <div className="w-16 h-1 bg-green-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChoose.map((item, index) => (
              <Card key={index} className="text-center hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    {item.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Frequently Asked Questions</h2>
            <div className="w-16 h-1 bg-green-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Get answers to common questions about Crop-Scout</p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-white rounded-lg border px-6">
                <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-green-600">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
};

export default Home;
