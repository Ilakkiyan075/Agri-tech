import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, Leaf, Wifi, BarChart2, Shield, Zap, Users } from "lucide-react";

const features = [
  {
    icon: <Clock className="h-8 w-8 text-green-600" />,
    title: "24/7 Support",
    description: "Round-the-clock assistance for all your farming needs."
  },
  {
    icon: <Leaf className="h-8 w-8 text-green-600" />,
    title: "Organic Focus",
    description: "Promoting sustainable and organic farming practices."
  },
  {
    icon: <Zap className="h-8 w-8 text-green-600" />,
    title: "Latest Agri-Tech",
    description: "Stay updated with cutting-edge agricultural technologies."
  },
  {
    icon: <BarChart2 className="h-8 w-8 text-green-600" />,
    title: "Crop Market",
    description: "Real-time market insights for better crop decisions."
  }
];

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-32 px-6 overflow-hidden bg-gradient-to-r from-green-600 to-green-800">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4yIj48cGF0aCBkPSJNMCAwaDQwdjQwSDB6Ii8+PC9nPjwvZz48L3N2Zz4=')]"></div>
        </div>
        <div className="relative max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Smart Farming for<br />
            <span className="text-green-300">Sustainable Future</span>
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto mb-10">
            Empowering farmers with AI-driven insights and modern agricultural technologies
            to maximize yield and promote sustainable farming practices.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button className="bg-white text-green-700 hover:bg-gray-100 px-8 py-6 text-lg font-medium">
              Get Started <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" className="bg-transparent hover:bg-white/10 text-white border-white/30 px-8 py-6 text-lg">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Key Features</h2>
            <div className="w-20 h-1 bg-green-600 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="p-8 bg-white rounded-lg hover:shadow-md transition-shadow text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
