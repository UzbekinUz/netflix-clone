import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Info, 
  Plus, 
  ThumbsUp, 
  ChevronDown, 
  Search, 
  Bell, 
  X,
  Volume2,
  VolumeX
} from 'lucide-react';

// Mock Data for the categories
const CATEGORIES = [
  { id: 1, title: "Trending Now", movies: [
    { id: 101, title: "Stranger Things", rating: "98% Match", year: "2022", episodes: "4 Seasons", desc: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments and terrifying supernatural forces.", image: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=1470&auto=format&fit=crop" },
    { id: 102, title: "The Crown", rating: "95% Match", year: "2023", episodes: "6 Seasons", desc: "This drama follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the 20th century.", image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1425&auto=format&fit=crop" },
    { id: 103, title: "Dark", rating: "99% Match", year: "2020", episodes: "3 Seasons", desc: "A family saga with a supernatural twist, set in a German town where the disappearance of two young children exposes the relationships among four families.", image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=1437&auto=format&fit=crop" },
    { id: 104, title: "Money Heist", rating: "97% Match", year: "2021", episodes: "5 Parts", desc: "Eight thieves take hostages and lock themselves in the Royal Mint of Spain as a criminal mastermind manipulates the police to carry out his plan.", image: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=1470&auto=format&fit=crop" },
    { id: 105, title: "The Witcher", rating: "92% Match", year: "2023", episodes: "3 Seasons", desc: "Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts.", image: "https://images.unsplash.com/photo-1514539079130-25950c84af65?q=80&w=1469&auto=format&fit=crop" },
    { id: 106, title: "Black Mirror", rating: "96% Match", year: "2023", episodes: "6 Seasons", desc: "An anthology series exploring a twisted, high-tech multiverse where humanity's greatest innovations and darkest instincts collide.", image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1459&auto=format&fit=crop" },
  ]},
  { id: 2, title: "Award-Winning Dramas", movies: [
    { id: 201, title: "The Queen's Gambit", rating: "99% Match", year: "2020", episodes: "Limited Series", desc: "In a 1950s orphanage, a young girl reveals an astonishing talent for chess and begins an unlikely journey to stardom while grappling with addiction.", image: "https://images.unsplash.com/photo-1529697210530-8c4bb1358fae?q=80&w=1470&auto=format&fit=crop" },
    { id: 202, title: "Ozark", rating: "94% Match", year: "2022", episodes: "4 Seasons", desc: "A financial adviser drags his family from Chicago to the Missouri Ozarks, where he must launder money to appease a drug boss.", image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=1470&auto=format&fit=crop" },
    { id: 203, title: "The Irishman", rating: "89% Match", year: "2019", episodes: "3h 29m", desc: "An assassin recalls his involvement with the Bufalino crime family and his role in the disappearance of his good friend Jimmy Hoffa.", image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=1470&auto=format&fit=crop" },
    { id: 204, title: "Roma", rating: "88% Match", year: "2018", episodes: "2h 15m", desc: "A year in the life of a middle-class family's maid in Mexico City in the early 1970s.", image: "https://images.unsplash.com/photo-1512149177596-f817c7ef5d4c?q=80&w=1470&auto=format&fit=crop" },
    { id: 205, title: "Mindhunter", rating: "97% Match", year: "2019", episodes: "2 Seasons", desc: "In the late 1970s, two FBI agents broaden the realms of criminal science by investigating the psychology behind murder.", image: "https://images.unsplash.com/photo-1501430654243-c934cec2e1c0?q=80&w=1470&auto=format&fit=crop" },
    { id: 206, title: "Beef", rating: "98% Match", year: "2023", episodes: "Limited Series", desc: "A road rage incident between two strangers — a failing contractor and a self-made entrepreneur — sparks a feud that brings out their darkest impulses.", image: "https://images.unsplash.com/photo-1542204172-3c1f81d081fe?q=80&w=1470&auto=format&fit=crop" },
  ]},
  { id: 3, title: "Comedies", movies: [
    { id: 301, title: "Seinfeld", rating: "95% Match", year: "1998", episodes: "9 Seasons", desc: "The continuing misadventures of neurotic New York City stand-up comedian Jerry Seinfeld and his equally neurotic friends.", image: "https://images.unsplash.com/photo-1593085512500-5d55148d6f0d?q=80&w=1470&auto=format&fit=crop" },
    { id: 302, title: "The Office", rating: "99% Match", year: "2013", episodes: "9 Seasons", desc: "A mockumentary on a group of typical office workers, where the workday consists of ego clashes, inappropriate behavior, and tedium.", image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1470&auto=format&fit=crop" },
    { id: 303, title: "Brooklyn Nine-Nine", rating: "96% Match", year: "2021", episodes: "8 Seasons", desc: "Comedy series following the exploits of Detective Jake Peralta and his diverse, lovable colleagues as they police the NYPD's 99th Precinct.", image: "https://images.unsplash.com/photo-1533227268408-a7647dddea7a?q=80&w=1470&auto=format&fit=crop" },
    { id: 304, title: "Schitt's Creek", rating: "94% Match", year: "2020", episodes: "6 Seasons", desc: "When rich video-store magnate Johnny Rose and his family suddenly find themselves broke, they are forced to leave their pampered lives to regroup in Schitt's Creek.", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1470&auto=format&fit=crop" },
    { id: 305, title: "Superstore", rating: "91% Match", year: "2021", episodes: "6 Seasons", desc: "A look at the lives of employees at a big-box megastore.", image: "https://images.unsplash.com/photo-1534452286302-2f5601b40ab8?q=80&w=1470&auto=format&fit=crop" },
    { id: 306, title: "Ted Lasso", rating: "98% Match", year: "2023", episodes: "3 Seasons", desc: "American college football coach Ted Lasso heads to London to manage AFC Richmond, a struggling English Premier League football team.", image: "https://images.unsplash.com/photo-1552667466-07770ae110d0?q=80&w=1470&auto=format&fit=crop" },
  ]}
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-colors duration-300 px-4 md:px-12 py-4 flex items-center justify-between ${isScrolled ? 'bg-black' : 'bg-gradient-to-b from-black/80 to-transparent'}`}>
      <div className="flex items-center gap-4 md:gap-10">
        <h1 className="text-red-600 text-2xl md:text-3xl font-bold tracking-tighter uppercase">Netflix</h1>
        <ul className="hidden md:flex items-center gap-5 text-sm text-gray-200">
          <li className="cursor-pointer hover:text-gray-400 font-semibold transition">Home</li>
          <li className="cursor-pointer hover:text-gray-400 transition">TV Shows</li>
          <li className="cursor-pointer hover:text-gray-400 transition">Movies</li>
          <li className="cursor-pointer hover:text-gray-400 transition">New & Popular</li>
          <li className="cursor-pointer hover:text-gray-400 transition">My List</li>
        </ul>
      </div>
      <div className="flex items-center gap-4 text-white">
        <Search className="w-5 h-5 cursor-pointer" />
        <Bell className="w-5 h-5 cursor-pointer" />
        <div className="w-8 h-8 rounded bg-blue-600 cursor-pointer"></div>
        <ChevronDown className="w-4 h-4 cursor-pointer" />
      </div>
    </nav>
  );
};

const Hero = ({ onPlay }) => {
  const [isMuted, setIsMuted] = useState(true);
  const mainMovie = CATEGORIES[0].movies[0];

  return (
    <div className="relative h-[80vh] md:h-[95vh] w-full">
      {/* Background Image / Placeholder for Video */}
      <div className="absolute inset-0">
        <img 
          src={mainMovie.image} 
          alt="Hero" 
          className="w-full h-full object-cover brightness-[0.6]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/20 to-transparent"></div>
        <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-[#141414] to-transparent"></div>
      </div>

      <div className="relative h-full flex flex-col justify-center px-4 md:px-12 max-w-2xl gap-4">
        <h2 className="text-4xl md:text-7xl font-bold text-white drop-shadow-xl">{mainMovie.title}</h2>
        <p className="text-white text-lg md:text-xl drop-shadow-md line-clamp-3">
          {mainMovie.desc}
        </p>
        <div className="flex items-center gap-3 mt-4">
          <button 
            onClick={() => onPlay(mainMovie)}
            className="flex items-center gap-2 bg-white text-black px-6 py-2 md:px-8 md:py-3 rounded font-bold hover:bg-white/80 transition"
          >
            <Play className="fill-black w-6 h-6" /> Play
          </button>
          <button className="flex items-center gap-2 bg-gray-500/50 text-white px-6 py-2 md:px-8 md:py-3 rounded font-bold hover:bg-gray-500/40 transition">
            <Info className="w-6 h-6" /> More Info
          </button>
        </div>
      </div>

      <div className="absolute bottom-24 right-0 flex items-center gap-4">
         <button 
            onClick={() => setIsMuted(!isMuted)}
            className="p-2 border-2 border-white/50 rounded-full text-white hover:bg-white/10 transition mr-12"
         >
            {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
         </button>
      </div>
    </div>
  );
};

const MovieRow = ({ title, movies, onSelect }) => {
  return (
    <div className="mb-8 md:mb-12 px-4 md:px-12 group">
      <h3 className="text-white text-lg md:text-2xl font-semibold mb-4 group-hover:text-gray-100 transition">
        {title}
      </h3>
      <div className="flex overflow-x-scroll no-scrollbar gap-2 md:gap-4 pb-4">
        {movies.map((movie) => (
          <div 
            key={movie.id}
            onClick={() => onSelect(movie)}
            className="flex-none w-40 md:w-64 aspect-video relative rounded-md overflow-hidden cursor-pointer transition duration-300 hover:scale-110 hover:z-10"
          >
            <img 
              src={movie.image} 
              alt={movie.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20 hover:bg-transparent transition-colors"></div>
            <div className="absolute bottom-2 left-2 right-2 text-white opacity-0 hover:opacity-100 transition-opacity">
               <p className="text-xs font-bold truncate">{movie.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Modal = ({ movie, onClose }) => {
  if (!movie) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="relative bg-[#181818] w-full max-w-4xl rounded-xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/60 rounded-full text-white hover:bg-white/20 transition"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="relative h-[40vh] md:h-[60vh]">
          <img src={movie.image} className="w-full h-full object-cover" alt={movie.title} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent"></div>
          <div className="absolute bottom-10 left-10">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">{movie.title}</h2>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 bg-white text-black px-8 py-2 rounded font-bold hover:bg-white/80 transition">
                <Play className="fill-black w-6 h-6" /> Play
              </button>
              <button className="p-2 border-2 border-gray-500 rounded-full text-white hover:border-white transition">
                <Plus className="w-6 h-6" />
              </button>
              <button className="p-2 border-2 border-gray-500 rounded-full text-white hover:border-white transition">
                <ThumbsUp className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        <div className="p-10 text-white grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-green-500 font-bold">{movie.rating}</span>
              <span className="border border-gray-500 px-1 text-xs">HD</span>
              <span>{movie.year}</span>
              <span>{movie.episodes}</span>
            </div>
            <p className="text-lg leading-relaxed text-gray-300">
              {movie.desc}
            </p>
          </div>
          <div className="space-y-4 text-sm">
            <div>
              <span className="text-gray-500">Cast: </span>
              <span className="text-gray-300">Winona Ryder, David Harbour, Finn Wolfhard, more</span>
            </div>
            <div>
              <span className="text-gray-500">Genres: </span>
              <span className="text-gray-300">Sci-Fi TV, Horror Series, Teen TV Shows</span>
            </div>
            <div>
              <span className="text-gray-500">This show is: </span>
              <span className="text-gray-300">Ominous, Scary, Suspenseful</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    // Prevent scrolling when modal is open
    if (selectedMovie) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedMovie]);

  return (
    <div className="min-h-screen bg-[#141414] font-sans selection:bg-red-600 selection:text-white">
      <Navbar />
      
      <main className="relative pb-24">
        <Hero onPlay={setSelectedMovie} />
        
        <div className="relative -mt-16 md:-mt-32 z-20">
          {CATEGORIES.map((cat) => (
            <MovieRow 
              key={cat.id} 
              title={cat.title} 
              movies={cat.movies} 
              onSelect={setSelectedMovie}
            />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="px-4 md:px-12 py-12 text-gray-500 text-sm max-w-5xl mx-auto space-y-8">
        <div className="flex gap-6 mb-4">
          <span className="cursor-pointer hover:underline">Audio Description</span>
          <span className="cursor-pointer hover:underline">Help Center</span>
          <span className="cursor-pointer hover:underline">Gift Cards</span>
          <span className="cursor-pointer hover:underline">Media Center</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
           <span className="cursor-pointer hover:underline">Investor Relations</span>
           <span className="cursor-pointer hover:underline">Jobs</span>
           <span className="cursor-pointer hover:underline">Terms of Use</span>
           <span className="cursor-pointer hover:underline">Privacy</span>
           <span className="cursor-pointer hover:underline">Legal Notices</span>
           <span className="cursor-pointer hover:underline">Cookie Preferences</span>
           <span className="cursor-pointer hover:underline">Corporate Information</span>
           <span className="cursor-pointer hover:underline">Contact Us</span>
        </div>
        <button className="border border-gray-500 px-2 py-1 hover:text-white transition">Service Code</button>
        <p className="text-xs">&copy; 1997-2024 Netflix, Inc.</p>
      </footer>

      {/* Movie Detail Modal */}
      {selectedMovie && (
        <Modal 
          movie={selectedMovie} 
          onClose={() => setSelectedMovie(null)} 
        />
      )}

      {/* Custom Global Styles */}
      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
}