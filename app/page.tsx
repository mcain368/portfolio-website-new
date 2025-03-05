// app/page.tsx
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, CarouselDots } from "@/components/ui/carousel";

const dashboards = [
  { title: "Coco-Cola Sales Dashboard", image: "/coke.jpeg" },
  { title: "Top North American Universities", image: "/north.jpeg" },
  { title: "Flights Dashboard", image: "/flights.jpeg" },
];

const projects = [
  { title: "Spotify Streams Analysis", description: "Analyzing correlations and associations with R.", github: "https://github.com/mcain368/Spotify-vs-Streams-Analysis" },
  { title: "Store Sales Analysis", description: "Utilizing Python to conduct analysis.", github: "https://github.com/mcain368/Super_Store" },
  { title: "Airbnb Forecasting Analysis", description: "Predicting sales trends with ML algorithms.", github: "https://github.com/mcain368/Airbnb-in-New-York" },
  { title: "Financial (Stock) Analysis", description: "Analyzing economic trends with Python and modeling.", github: "https://github.com/mcain368/NCB" },
];

const presentations = [
  { title: "E-Commerce Google Analytics", link: "https://drive.google.com/file/d/1b_jDLEQhzGbGls9i6OsuKOrvsQybObPH/view?usp=drive_link" },
  { title: "Data Analytics Overview", link: "https://drive.google.com/file/d/10-tY5WUx7HPM0Y642LNcMOEV5Je-OnFb/view" },
  { title: "NYC Housing Rent-Income Project", link: "https://drive.google.com/file/d/142fandNLyTPmxtIA_Mvs9ViNguZzcQEx/view?usp=drive_link" },
  { title: "Spotify Streams", link: "https://drive.google.com/file/d/18PHPhngsrRxJibUVVJ-4LBTlFPq_4-_D/view?usp=drive_link" },
];

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white p-8">
      <header className="text-center mb-10">
        <h1 className="text-5xl font-bold animate-fade-in">My Portfolio</h1>
        <p className="text-gray-400 mt-2">Data Analyst | Business Analyst</p>
        <nav className="flex justify-center gap-6 mt-4">
          <a href="#home" className="hover:text-blue-400 transition duration-300">Home</a>
          <a href="#projects" className="hover:text-blue-400 transition duration-300">Projects</a>
          <a href="#skills" className="hover:text-blue-400 transition duration-300">Skills</a>
          <a href="#contact" className="hover:text-blue-400 transition duration-300">Contact</a>
        </nav>
      </header>

      <section id="home" className="text-center mb-16">
        <h2 className="text-3xl font-semibold">About Me</h2>
        <img src="/profile headshot.png" alt="My Picture" className="mx-auto rounded-full w-40 h-40 mt-4 shadow-lg" />
        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          I am a results-driven professional with expertise in marketing, business analysis, operations management,
          data analytics, and data visualization. With a Master’s in Business Analytics and a Bachelor’s in Marketing and Management Studies,
          I specialize in transforming complex data into actionable insights that drive business efficiency and growth.
        </p>
      </section>

      <section id="projects">
        <h2 className="text-3xl font-semibold text-center mb-6">Dashboards</h2>
        <Carousel className="w-full max-w-5xl mx-auto">
          <CarouselContent>
            {dashboards.map((dashboard, index) => (
              <CarouselItem key={index}>
                <div className="p-4">
                  <Card className="bg-gray-800 rounded-lg p-4 shadow-lg transform transition duration-500 hover:scale-105">
                    <div className="relative w-full rounded overflow-hidden" style={{ paddingBottom: "51.97%" }}>
                      <img
                        src={dashboard.image}
                        alt={dashboard.title}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    </div>
                    <CardContent>
                      <h3 className="text-xl font-semibold mt-4">{dashboard.title}</h3>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
          <CarouselDots />
        </Carousel>
      </section>

      <section id="projects" className="mt-16">
        <h2 className="text-3xl font-semibold text-center mb-6">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <Card key={index} className="bg-gray-800 rounded-lg p-4 shadow-lg transform transition duration-500 hover:scale-105">
              <CardContent>
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="text-gray-400 text-sm mt-2">{project.description}</p>
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="mt-4">
                    <FaGithub className="mr-2" /> Code
                  </Button>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="presentations" className="mt-16 text-center">
        <h2 className="text-3xl font-semibold">Presentations</h2>
        <ul className="mt-4 text-gray-400">
          {presentations.map((presentation, index) => (
            <li key={index} className="mt-2">
              <a href={presentation.link} className="hover:text-blue-400 transition duration-300">{presentation.title}</a>
            </li>
          ))}
        </ul>
      </section>

      <section id="skills" className="text-center mt-16">
        <h2 className="text-3xl font-semibold">Skills</h2>
        <p className="text-gray-400 mt-4">Python | R | SQL | Power BI | Data Visualization | Project Management | Tableau</p>
      </section>

      <section id="contact" className="text-center mt-16">
        <h2 className="text-3xl font-semibold">Contact</h2>
        <p className="text-gray-400 mt-4">Feel free to connect with me!</p>
        <div className="flex justify-center gap-4 mt-4">
          <a href="https://www.linkedin.com/in/ideator876/" target="_blank" rel="noopener noreferrer">
            <FaLinkedin size={30} className="hover:text-blue-500 transition duration-300" />
          </a>
          <a href="mailto:your-email@example.com">
            <FaEnvelope size={30} className="hover:text-gray-300 transition duration-300" />
          </a>
          <a href="https://github.com/mcain368" target="_blank" rel="noopener noreferrer">
            <FaGithub size={30} className="hover:text-gray-300 transition duration-300" />
          </a>
        </div>
      </section>
    </div>
  );
}