import React, { useState } from 'react';
import { Button } from './components/ui/button';
import { Card } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { ExternalLink, ChevronLeft, User, Briefcase, MessageSquare } from 'lucide-react';

type Page = 'home' | 'bio' | 'portfolio' | 'pitch';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const HomePage = () => (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,0,0.03)_1px,transparent_1px)] bg-[size:50px_50px] animate-pulse"></div>
      
      <div className="max-w-4xl w-full text-center relative z-10">
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl mb-6 bg-gradient-to-r from-green-400 via-green-300 to-emerald-400 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(34,197,94,0.3)] animate-pulse">
            Daniel Nzioki Musyoka
          </h1>
          <p className="text-xl md:text-2xl text-green-100 mb-12 leading-relaxed px-4 drop-shadow-[0_0_10px_rgba(34,197,94,0.2)]">
            Data Scientist & AI Professional | Transforming Complex Data into Actionable Insights for Strategic Impact
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Button 
            onClick={() => setCurrentPage('bio')}
            className="w-full sm:w-auto bg-transparent border-2 border-green-400 text-green-400 hover:bg-green-400 hover:text-black px-8 py-3 rounded-lg shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:shadow-[0_0_30px_rgba(34,197,94,0.6)] transition-all duration-300 backdrop-blur-sm"
          >
            <User className="mr-2 h-5 w-5" />
            My Bio
          </Button>
          <Button 
            onClick={() => setCurrentPage('portfolio')}
            className="w-full sm:w-auto bg-transparent border-2 border-emerald-400 text-emerald-400 hover:bg-emerald-400 hover:text-black px-8 py-3 rounded-lg shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.6)] transition-all duration-300 backdrop-blur-sm"
          >
            <Briefcase className="mr-2 h-5 w-5" />
            My Portfolio
          </Button>
          <Button 
            onClick={() => setCurrentPage('pitch')}
            className="w-full sm:w-auto bg-transparent border-2 border-lime-400 text-lime-400 hover:bg-lime-400 hover:text-black px-8 py-3 rounded-lg shadow-[0_0_20px_rgba(163,230,53,0.3)] hover:shadow-[0_0_30px_rgba(163,230,53,0.6)] transition-all duration-300 backdrop-blur-sm"
          >
            <MessageSquare className="mr-2 h-5 w-5" />
            My Elevator Pitch
          </Button>
        </div>
      </div>
    </div>
  );

  const BioPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black p-4 relative overflow-hidden">
      {/* Matrix-style background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.1)_0%,transparent_70%)] animate-pulse"></div>
      
      <div className="max-w-4xl mx-auto py-8 relative z-10">
        <Button 
          onClick={() => setCurrentPage('home')}
          className="mb-8 bg-transparent border border-green-400 text-green-400 hover:bg-green-400 hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(34,197,94,0.3)] hover:shadow-[0_0_25px_rgba(34,197,94,0.6)]"
        >
          <ChevronLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Button>
        
        <Card className="p-8 shadow-[0_0_50px_rgba(34,197,94,0.2)] border border-green-400/30 bg-black/70 backdrop-blur-md">
          <h1 className="text-4xl mb-8 text-center text-green-400 drop-shadow-[0_0_20px_rgba(34,197,94,0.5)]">About Me</h1>
          
          <div className="space-y-6 text-green-100 leading-relaxed">
            <p className="hover:text-green-300 transition-colors duration-300">
              I am a passionate and results-driven Data Science and AI professional with hands-on experience in analytics, predictive modeling, and automation. Currently, I am contributing to impactful, large-scale initiatives at the Kenya Revenue Authority, where I support intelligent decision-making by transforming complex datasets into clear, actionable insights.
            </p>
            
            <p className="hover:text-green-300 transition-colors duration-300">
              My work focuses on leveraging tools like Python, SQL, and predictive algorithms to solve real-world problems in areas such as revenue forecasting, risk profiling, and fraud detection. I thrive on the challenge of digging into data to uncover patterns, build robust models, and drive innovation that leads to tangible outcomes.
            </p>
            
            <p className="hover:text-green-300 transition-colors duration-300">
              I hold a Bachelor of Science in Computer Science from The Catholic University of Eastern Africa and am continuously enhancing my skills through certifications in AI and Scientific Computing. I am eager to leverage my technical expertise and analytical mindset to tackle new challenges and deliver data-driven solutions.
            </p>
            
            <div className="bg-gradient-to-r from-green-950/50 to-emerald-950/50 p-6 rounded-lg mt-8 border border-green-400/20 shadow-[inset_0_0_20px_rgba(34,197,94,0.1)]">
              <h2 className="text-2xl mb-4 text-green-400 drop-shadow-[0_0_10px_rgba(34,197,94,0.5)]">Key Highlights</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="hover:bg-green-900/20 p-3 rounded transition-all duration-300">
                  <h3 className="font-semibold text-green-300 mb-2">Current Role:</h3>
                  <p className="text-green-100">Data Science & AI Intern at Kenya Revenue Authority</p>
                </div>
                <div className="hover:bg-green-900/20 p-3 rounded transition-all duration-300">
                  <h3 className="font-semibold text-green-300 mb-2">Core Expertise:</h3>
                  <p className="text-green-100">Data Analysis, Predictive Modeling, Automation, Web Scraping</p>
                </div>
                <div className="hover:bg-green-900/20 p-3 rounded transition-all duration-300">
                  <h3 className="font-semibold text-green-300 mb-2">Technical Stack:</h3>
                  <p className="text-green-100">Python (pandas, Beautiful Soup), SQL, PostgreSQL, Data Management</p>
                </div>
                <div className="hover:bg-green-900/20 p-3 rounded transition-all duration-300">
                  <h3 className="font-semibold text-green-300 mb-2">Education:</h3>
                  <p className="text-green-100">BSc. Computer Science</p>
                </div>
                <div className="md:col-span-2 hover:bg-green-900/20 p-3 rounded transition-all duration-300">
                  <h3 className="font-semibold text-green-300 mb-2">Certifications:</h3>
                  <p className="text-green-100">ALX AI Career Essentials, FreeCodeCamp Scientific Computing</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );

  const PortfolioPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black p-4 relative overflow-hidden">
      {/* Animated circuit pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-32 h-32 border border-green-400 rounded-full animate-spin"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 border border-emerald-400 rounded-full animate-pulse"></div>
        <div className="absolute top-1/2 left-1/3 w-16 h-16 border border-lime-400 rotate-45 animate-bounce"></div>
      </div>
      
      <div className="max-w-4xl mx-auto py-8 relative z-10">
        <Button 
          onClick={() => setCurrentPage('home')}
          className="mb-8 bg-transparent border border-emerald-400 text-emerald-400 hover:bg-emerald-400 hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.6)]"
        >
          <ChevronLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Button>
        
        <Card className="p-8 shadow-[0_0_50px_rgba(16,185,129,0.2)] border border-emerald-400/30 bg-black/70 backdrop-blur-md">
          <h1 className="text-4xl mb-8 text-center text-emerald-400 drop-shadow-[0_0_20px_rgba(16,185,129,0.5)]">My Projects & Work</h1>
          
          <p className="text-green-100 mb-8 text-center drop-shadow-[0_0_5px_rgba(34,197,94,0.3)]">
            Here are a few examples of my work that showcase my skills in data manipulation, extraction, and analysis.
          </p>

          <div className="space-y-8">
            <Card className="p-6 bg-gradient-to-r from-green-950/50 to-emerald-950/50 border border-green-400/30 shadow-[0_0_30px_rgba(34,197,94,0.1)] hover:shadow-[0_0_40px_rgba(34,197,94,0.2)] transition-all duration-300">
              <div className="flex flex-col sm:flex-row justify-between items-start mb-4">
                <h2 className="text-2xl text-green-300 mb-2 sm:mb-0 drop-shadow-[0_0_10px_rgba(34,197,94,0.4)]">Web Scraping with Python and Beautiful Soup</h2>
                <Badge className="bg-green-400/20 text-green-300 border border-green-400/50 shadow-[0_0_10px_rgba(34,197,94,0.3)]">May 2025</Badge>
              </div>
              
              <p className="text-green-100 mb-4 hover:text-green-200 transition-colors duration-300">
                This project demonstrates my ability to efficiently collect data from the web. Using Python in a Google Colab environment, I built a script to scrape, clean, and structure web data into a structured pandas DataFrame. The final dataset was exported to a .csv file, making it ready for in-depth analysis and future use.
              </p>
              
              <div className="mb-4">
                <h3 className="font-semibold text-green-300 mb-2">Technologies Used:</h3>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-lime-400/20 text-lime-300 border border-lime-400/50">Python</Badge>
                  <Badge className="bg-lime-400/20 text-lime-300 border border-lime-400/50">Beautiful Soup</Badge>
                  <Badge className="bg-lime-400/20 text-lime-300 border border-lime-400/50">pandas</Badge>
                  <Badge className="bg-lime-400/20 text-lime-300 border border-lime-400/50">requests</Badge>
                </div>
              </div>
              
              <div className="mb-4">
                <h3 className="font-semibold text-green-300 mb-2">Key Skills Demonstrated:</h3>
                <p className="text-green-100">Data Acquisition, Data Cleaning, Automation</p>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-r from-emerald-950/50 to-teal-950/50 border border-emerald-400/30 shadow-[0_0_30px_rgba(16,185,129,0.1)] hover:shadow-[0_0_40px_rgba(16,185,129,0.2)] transition-all duration-300">
              <h2 className="text-2xl text-emerald-300 mb-4 drop-shadow-[0_0_10px_rgba(16,185,129,0.4)]">Complete Portfolio Website</h2>
              <p className="text-green-100 mb-4 hover:text-green-200 transition-colors duration-300">
                Explore my comprehensive portfolio showcasing additional projects, skills, and achievements in data science and AI.
              </p>
              <a 
                href="https://daniel059.github.io/Musyoka_Daniel_Portfolio/Portfolio/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-transparent border-2 border-emerald-400 text-emerald-400 hover:bg-emerald-400 hover:text-black rounded-lg transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.6)]"
              >
                <ExternalLink className="mr-2 h-5 w-5" />
                View Full Portfolio
              </a>
            </Card>
          </div>

          <div className="mt-8 p-4 bg-green-950/20 rounded-lg border border-green-400/20 shadow-[inset_0_0_20px_rgba(34,197,94,0.05)]">
            <p className="text-green-200/70 text-sm italic">
              {/* Note: As you complete more projects during your internship, like building a predictive model or creating a dashboard, you can add them here with a similar format. You can also add your university projects if they are relevant. */}
            </p>
          </div>
        </Card>
      </div>
    </div>
  );

  const ElevatorPitchPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black p-4 relative overflow-hidden">
      {/* Digital rain effect */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-lime-400 to-transparent animate-pulse"></div>
        <div className="absolute top-0 left-2/4 w-px h-full bg-gradient-to-b from-transparent via-green-400 to-transparent animate-pulse delay-1000"></div>
        <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-transparent via-emerald-400 to-transparent animate-pulse delay-2000"></div>
      </div>
      
      <div className="max-w-4xl mx-auto py-8 relative z-10">
        <Button 
          onClick={() => setCurrentPage('home')}
          className="mb-8 bg-transparent border border-lime-400 text-lime-400 hover:bg-lime-400 hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(163,230,53,0.3)] hover:shadow-[0_0_25px_rgba(163,230,53,0.6)]"
        >
          <ChevronLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Button>
        
        <Card className="p-8 shadow-[0_0_50px_rgba(163,230,53,0.2)] border border-lime-400/30 bg-black/70 backdrop-blur-md">
          <h1 className="text-4xl mb-8 text-center text-lime-400 drop-shadow-[0_0_20px_rgba(163,230,53,0.5)]">My 30-Second Pitch</h1>
          
          <div className="text-center">
            <Card className="p-8 bg-gradient-to-r from-lime-950/50 to-green-950/50 border border-lime-400/30 mb-8 shadow-[inset_0_0_30px_rgba(163,230,53,0.1)] hover:shadow-[inset_0_0_40px_rgba(163,230,53,0.15)] transition-all duration-500">
              <p className="text-lg text-green-100 leading-relaxed hover:text-green-200 transition-colors duration-300 drop-shadow-[0_0_10px_rgba(34,197,94,0.2)]">
                I am a Data Scientist who bridges the gap between raw data and strategic action. I specialize in using Python and machine learning to build predictive models and automate processes that enhance decision-making and operational efficiency. At the Kenya Revenue Authority, I directly contribute to improving revenue collection and fraud detection by turning complex data into clear, innovative solutions. I am passionate about using data to solve challenging problems and drive meaningful impact.
              </p>
            </Card>
            
            <div className="bg-gradient-to-r from-green-950/50 to-lime-950/50 p-6 rounded-lg border border-green-400/30 shadow-[inset_0_0_20px_rgba(34,197,94,0.1)]">
              <h2 className="text-xl mb-4 text-green-300 drop-shadow-[0_0_10px_rgba(34,197,94,0.4)]">Quick Summary Version</h2>
              <p className="text-green-100 italic hover:text-green-200 transition-colors duration-300">
                "Data Scientist & AI Intern | Leveraging Python and predictive modeling to turn complex data into innovative solutions for revenue forecasting and fraud detection at the Kenya Revenue Authority."
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'bio':
        return <BioPage />;
      case 'portfolio':
        return <PortfolioPage />;
      case 'pitch':
        return <ElevatorPitchPage />;
      default:
        return <HomePage />;
    }
  };

  return <>{renderCurrentPage()}</>;
}