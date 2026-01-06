const About = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">About GreenCare AI</h1>
      <div className="prose max-w-3xl">
        <p className="text-lg mb-4">
          GreenCare AI is an innovative platform designed to empower farmers and agricultural professionals with 
          data-driven insights and modern technology to enhance farming practices and increase productivity.
        </p>
        <p className="mb-4">
          Our mission is to bridge the gap between traditional farming and modern technology, making agricultural 
          intelligence accessible to everyone in the farming community.
        </p>
        <h2 className="text-2xl font-semibold mt-6 mb-3">Our Features</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Advanced crop analysis and recommendations</li>
          <li>Real-time market prices and trends</li>
          <li>Latest agricultural technologies and practices</li>
          <li>Personalized farming insights</li>
        </ul>
      </div>
    </div>
  );
};

export default About;
