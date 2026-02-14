import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { User, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { useUser } from "@/contexts/UserContext";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const LoginForm = () => {
  const { user, updateUser } = useUser();
  const [formData, setFormData] = useState({
    email: user?.email || "",
    username: user?.username || "",
    location: user?.location || "",
    landArea: user?.landArea || ""
  });

  useEffect(() => {
    if (user) {
      setFormData({
        email: user.email,
        username: user.username,
        location: user.location,
        landArea: user.landArea
      });
    }
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser(formData);
    console.log("Login form submitted and saved:", formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">Email/Phone Number</Label>
        <Input
          id="email"
          name="email"
          type="text"
          placeholder="Enter your email or phone"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="username">Username</Label>
        <Input
          id="username"
          name="username"
          type="text"
          placeholder="Choose a username"
          value={formData.username}
          onChange={handleChange}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="location">Location</Label>
        <Input
          id="location"
          name="location"
          type="text"
          placeholder="Enter your location"
          value={formData.location}
          onChange={handleChange}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="landArea">Land Area (acres)</Label>
        <Input
          id="landArea"
          name="landArea"
          type="number"
          placeholder="Enter land area in acres"
          value={formData.landArea}
          onChange={handleChange}
          min="0"
          step="0.01"
          required
        />
      </div>
      <Button type="submit" className="w-full bg-green-600 hover:bg-green-700">
        Login / Register
      </Button>
    </form>
  );
};

const NavBar = () => {
  const { user } = useUser();
  const location = useLocation();
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/crop-analysis", label: "Crop Analysis" },
    { path: "/agnews", label: "Agnews" },
    { path: "/crop-market", label: "Crop Market" },
    { path: "/about", label: "About" },
  ];

  return (
    <nav className="fixed w-full z-50 py-6 bg-white/80 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-gray-900">
            Crop-Scout
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-gray-600 hover:text-green-600 transition-colors text-sm font-medium ${location.pathname === item.path ? "text-green-600" : ""
                  }`}
              >
                {item.label}
              </Link>
            ))}
            <Dialog open={isLoginOpen} onOpenChange={setIsLoginOpen}>
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  className="ml-4 bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-6 py-2 h-auto"
                >
                  <User className="h-4 w-4 mr-2" /> {user ? `Hello, ${user.username}` : "User Login"}
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>{user ? "Update Farmer Profile" : "Farmer Login / Register"}</DialogTitle>
                  <DialogDescription>
                    {user ? "Update your details below." : "Enter your details to access your account or create a new one."}
                  </DialogDescription>
                </DialogHeader>
                <LoginForm />
              </DialogContent>
            </Dialog>
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden text-gray-700">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
