import { WeatherCard } from "@/features/news/WeatherCard";
import { AgnewsPageSection } from "@/features/news/AgnewsPageSection";

const Agnews = () => {
    return (
        <div className="container mx-auto px-4 py-12">
            <div className="flex flex-col md:flex-row gap-8 mb-12">
                <div className="flex-1">
                    <h1 className="text-4xl font-bold mb-4 text-gray-900">Agnews</h1>
                    <p className="text-lg text-gray-600 max-w-2xl mb-6">
                        Stay updated with real-time weather, latest agricultural innovations, and
                        essential government schemes specifically curated for you.
                    </p>

                    {/* Quick Info Box */}
                    <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg max-w-2xl">
                        <h3 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
                            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                            </svg>
                            How to Get Personalized Updates
                        </h3>
                        <ul className="text-sm text-blue-800 space-y-1 ml-7">
                            <li>• Click <span className="font-medium">"User Login"</span> in the top right to set your location</li>
                            <li>• Weather updates will automatically adjust to your area</li>
                            <li>• News is curated based on latest agricultural developments in India</li>
                        </ul>
                    </div>
                </div>
                <div className="w-full md:w-96">
                    <WeatherCard />
                </div>
            </div>

            <AgnewsPageSection />
        </div>
    );
};

export default Agnews;
