
import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import { AppStoreIcon, GooglePlayIcon, GolfIcon, ChartBarIcon, TrophyIcon, StarIcon } from './components/icons';

interface Feature {
  // Fix: Changed JSX.Element to React.ReactNode to resolve "Cannot find namespace 'JSX'" error.
  icon: React.ReactNode;
  title: string;
  description: string;
  imageUrl: string;
}

interface Testimonial {
  quote: string;
  name: string;
  title: string;
  avatarUrl: string;
}

const features: Feature[] = [
  {
    icon: <GolfIcon />,
    title: "Hyper-Realistic Simulation",
    description: "Experience every swing in stunning 3D. Our advanced physics engine simulates real-world wind, elevation, and ground conditions for an unparalleled virtual golf experience.",
    imageUrl: "https://picsum.photos/seed/golf1/600/800"
  },
  {
    icon: <TrophyIcon />,
    title: "Daily Hole-in-One Challenge",
    description: "A new, unique par-3 hole awaits you every day. Test your precision, sink it in one, and claim exclusive rewards and bragging rights.",
    imageUrl: "https://picsum.photos/seed/golf2/600/800"
  },
  {
    icon: <ChartBarIcon />,
    title: "Climb the Global Ranks",
    description: "Compete against players worldwide on daily and all-time leaderboards. Take your best shot, improve your rank, and become a legend of the green.",
    imageUrl: "https://picsum.photos/seed/golf3/600/800"
  },
];

const testimonials: Testimonial[] = [
  {
    quote: "Best Shot has completely changed my commute. The daily challenge is addictive, and the physics feel incredibly realistic. It's a must-have for any golf fan!",
    name: "Alex Johnson",
    title: "Pro Golfer",
    avatarUrl: "https://picsum.photos/seed/avatar1/100/100"
  },
  {
    quote: "I never thought a mobile game could be this beautiful and challenging. The attention to detail in the environments is just breathtaking. 10/10!",
    name: "Samantha Lee",
    title: "App Critic",
    avatarUrl: "https://picsum.photos/seed/avatar2/100/100"
  },
  {
    quote: "The leaderboards add such a great competitive edge. I'm constantly checking my rank and trying to beat my friends. It's competitive golf right in your pocket.",
    name: "Michael Chen",
    title: "Casual Gamer",
    avatarUrl: "https://picsum.photos/seed/avatar3/100/100"
  },
];

const AnimatedComponent = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-in-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      {children}
    </div>
  );
};

const DownloadButtons = () => (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
        <a href="#" className="flex items-center justify-center gap-3 bg-white text-slate-900 font-semibold py-3 px-6 rounded-lg w-full sm:w-auto hover:bg-gray-200 transition-colors duration-300 transform hover:scale-105">
            <AppStoreIcon />
            <div>
                <p className="text-xs">Download on the</p>
                <p className="text-lg -mt-1">App Store</p>
            </div>
        </a>
        <a href="#" className="flex items-center justify-center gap-3 bg-white text-slate-900 font-semibold py-3 px-6 rounded-lg w-full sm:w-auto hover:bg-gray-200 transition-colors duration-300 transform hover:scale-105">
            <GooglePlayIcon />
            <div>
                <p className="text-xs">GET IT ON</p>
                <p className="text-lg -mt-1">Google Play</p>
            </div>
        </a>
    </div>
);

const App: React.FC = () => {
  return (
    <div className="bg-slate-900 text-gray-200 overflow-x-hidden">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden px-4 pt-20">
            <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{backgroundImage: "url('https://picsum.photos/seed/golfcourse/1920/1080')", filter: 'blur(8px)', transform: 'scale(1.1)'}}></div>
            <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-lime-500/20 rounded-full filter blur-3xl animate-pulse"></div>

            <div className="relative z-10">
                <AnimatedComponent>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white uppercase tracking-tighter">
                        Your Daily <span className="text-lime-400">Hole-In-One</span> Awaits
                    </h1>
                </AnimatedComponent>
                <AnimatedComponent>
                    <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-300">
                        Master the green with the ultimate 3D golf simulator. Experience hyper-realistic conditions, conquer daily challenges, and climb the global leaderboards.
                    </p>
                </AnimatedComponent>
                <AnimatedComponent>
                    <DownloadButtons />
                </AnimatedComponent>
                <AnimatedComponent>
                    <div className="mt-12 flex justify-center">
                        <img src="https://picsum.photos/seed/phone/300/600" alt="Best Shot app on a phone" className="rounded-3xl shadow-2xl shadow-lime-500/20 max-w-xs w-full transition duration-500 hover:scale-105 hover:shadow-lime-400/30"/>
                    </div>
                </AnimatedComponent>
            </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 sm:py-32 bg-slate-950/50">
          <div className="container mx-auto px-4">
            <AnimatedComponent>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold text-white">Precision in Your Palm</h2>
                <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">Take your game to the next level with features designed for champions.</p>
              </div>
            </AnimatedComponent>
            <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-12">
              {features.map((feature, index) => (
                <AnimatedComponent key={index}>
                    <div className="bg-slate-800/50 p-8 rounded-2xl h-full flex flex-col items-center text-center border border-slate-700 hover:border-lime-400 transition-all duration-300 group">
                        <div className="bg-lime-400/10 text-lime-400 p-4 rounded-full mb-6">
                            {feature.icon}
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                        <p className="text-gray-400 flex-grow">{feature.description}</p>
                        <div className="mt-8 w-48 h-80 overflow-hidden rounded-2xl shadow-lg group-hover:scale-105 transition-transform duration-300">
                            <img src={feature.imageUrl} alt={feature.title} className="w-full h-full object-cover" />
                        </div>
                    </div>
                </AnimatedComponent>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-20 sm:py-32">
          <div className="container mx-auto px-4">
            <AnimatedComponent>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold text-white">From the Community</h2>
                <p className="mt-4 text-lg text-gray-400">Don't just take our word for it. Here's what players are saying.</p>
              </div>
            </AnimatedComponent>
            <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <AnimatedComponent key={index}>
                    <div className="bg-slate-800 p-8 rounded-xl h-full flex flex-col border border-slate-700">
                        <div className="flex text-lime-400 mb-4">
                            {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
                        </div>
                        <p className="text-gray-300 mb-6 flex-grow">"{testimonial.quote}"</p>
                        <div className="flex items-center">
                            <img src={testimonial.avatarUrl} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4"/>
                            <div>
                                <p className="font-semibold text-white">{testimonial.name}</p>
                                <p className="text-sm text-gray-400">{testimonial.title}</p>
                            </div>
                        </div>
                    </div>
                </AnimatedComponent>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section id="download" className="py-20 sm:py-32 bg-slate-950/50">
            <div className="container mx-auto px-4 text-center">
                <AnimatedComponent>
                    <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">Ready to Take Your <span className="text-lime-400">Best Shot?</span></h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-300">Download the app now and start your journey to becoming a golf legend. Your daily challenge is waiting.</p>
                    <DownloadButtons />
                </AnimatedComponent>
            </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default App;