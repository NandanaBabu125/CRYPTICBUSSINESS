import { useState, useEffect, useRef } from 'react';
import { Camera, CheckCircle, Home, Book } from 'lucide-react';
import { BrowserMultiFormatReader } from '@zxing/library';

const Index = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [unlockedLevel, setUnlockedLevel] = useState(0);
  const [scanning, setScanning] = useState(false);
  const [bgIndex, setBgIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const codeReaderRef = useRef<BrowserMultiFormatReader | null>(null);

  // Mystery background images
  const backgrounds = [
    'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=2000', // Old keys
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2000', // Mystical mountains
    'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2000', // Night sky
    'https://images.unsplash.com/photo-1476820865390-c52aeebb9891?q=80&w=2000', // Treasure map style
    'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2000', // Ancient temple
    'https://images.unsplash.com/photo-1542224126-4e1ed3b6ef86?q=80&w=2000', // Dark forest
  ];

  // Rotate background images
  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % backgrounds.length);
    }, 5000); // Change every 5 seconds
    return () => clearInterval(interval);
  }, []);

  // Load progress from memory
  useEffect(() => {
    const saved = localStorage.getItem('crypticProgress');
    if (saved) {
      const progress = JSON.parse(saved);
      setUnlockedLevel(progress.level);
      setCurrentPage(progress.page);
    }
  }, []);

  // Save progress
  const saveProgress = (level: number, page: string) => {
    localStorage.setItem('crypticProgress', JSON.stringify({ level, page }));
    setUnlockedLevel(level);
    setCurrentPage(page);
  };

  // QR Scanner with actual reading capability
  const startScanning = async () => {
    setScanning(true);
    try {
      codeReaderRef.current = new BrowserMultiFormatReader();
      
      await codeReaderRef.current.decodeFromVideoDevice(
        undefined,
        videoRef.current!,
        (result, error) => {
          if (result) {
            const code = result.getText();
            handleQRCodeScan(code);
          }
        }
      );
    } catch (err) {
      alert('Camera access denied. Please allow camera access.');
      setScanning(false);
    }
  };

  const handleQRCodeScan = (code: string) => {
    // Check if it's a valid cryptic hunt code
    const match = code.match(/CRYPTIC_LEVEL_(\d+)/);
    
    if (!match) {
      alert('Invalid QR code. Please scan a Cryptic Hunt QR code.');
      return;
    }

    const scannedLevel = parseInt(match[1]);
    
    // Check if scanning the right level
    if (scannedLevel === 1 && unlockedLevel === 0) {
      // Start the game
      saveProgress(1, 'level1');
      stopScanning();
    } else if (scannedLevel === unlockedLevel + 1) {
      // Progress to next level
      if (scannedLevel <= 10) {
        saveProgress(scannedLevel, `level${scannedLevel}`);
      } else {
        saveProgress(scannedLevel, 'end');
      }
      stopScanning();
    } else if (scannedLevel <= unlockedLevel) {
      alert(`You've already completed Level ${scannedLevel}. Look for Level ${unlockedLevel + 1} QR code.`);
    } else {
      alert(`This is Level ${scannedLevel}. You need to complete Level ${unlockedLevel + 1} first.`);
    }
  };

  const stopScanning = () => {
    if (codeReaderRef.current) {
      codeReaderRef.current.reset();
    }
    setScanning(false);
  };

  // Level content template
  const levelContent: Record<number, { title: string; clue: string; image: string | null }> = {
    1: { 
      title: 'The Beginning',
      clue: 'Where shadows dance and secrets hide, the first key awaits in plain sight...',
      image: null
    },
    2: { 
      title: 'Hidden Patterns',
      clue: 'Decode the symbols to reveal your path forward.',
      image: null
    },
    3: { 
      title: 'The Cipher',
      clue: 'Numbers tell stories. Can you hear what they say?',
      image: null
    },
    4: { 
      title: 'Reflections',
      clue: 'Sometimes the answer is not what it seems, but what it reflects.',
      image: null
    },
    5: { 
      title: 'Ancient Riddle',
      clue: 'I speak without a mouth and hear without ears. I have no body, but come alive with wind.',
      image: null
    },
    6: { 
      title: 'The Map',
      clue: 'X marks the spot, but which X is true?',
      image: null
    },
    7: { 
      title: 'Color Code',
      clue: 'Red to blue, yellow to green. The sequence reveals what lies between.',
      image: null
    },
    8: { 
      title: 'The Puzzle',
      clue: 'Piece together the fragments of truth scattered before you.',
      image: null
    },
    9: { 
      title: 'Final Trial',
      clue: 'Everything you learned brings you here. One last challenge remains.',
      image: null
    },
    10: { 
      title: 'The Gate',
      clue: 'The treasure lies beyond. But first, prove you are worthy.',
      image: null
    }
  };

  // Home Page
  const HomePage = () => (
    <div className="min-h-screen flex items-center justify-center p-4 overflow-hidden relative">
      {/* Foggy plain color backgrounds with smooth transitions */}
      {backgrounds.map((bg, index) => (
        <div
          key={index}
          className="absolute inset-0 transition-opacity duration-[3000ms]"
          style={{
            background: bg,
            opacity: bgIndex === index ? 1 : 0,
            zIndex: 0
          }}
        />
      ))}
      
      {/* Foggy overlay for atmosphere */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-amber-950/40 to-black/60 z-10"></div>
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px] z-10"></div>
      {/* Floating mysterious objects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-20">
        {/* Floating keys */}
        <div className="absolute top-20 left-10 text-6xl opacity-20 animate-float" style={{animationDelay: '0s'}}>🔑</div>
        <div className="absolute top-40 right-20 text-5xl opacity-15 animate-float" style={{animationDelay: '2s'}}>🗝️</div>
        <div className="absolute bottom-32 left-1/4 text-4xl opacity-20 animate-float" style={{animationDelay: '4s'}}>🔑</div>
        
        {/* Floating magnifying glasses */}
        <div className="absolute top-1/3 right-10 text-5xl opacity-20 animate-float-slow" style={{animationDelay: '1s'}}>🔍</div>
        <div className="absolute bottom-20 right-1/3 text-6xl opacity-15 animate-float-slow" style={{animationDelay: '3s'}}>🔎</div>
        
        {/* Floating scrolls and maps */}
        <div className="absolute top-60 left-1/3 text-5xl opacity-20 animate-float" style={{animationDelay: '1.5s'}}>📜</div>
        <div className="absolute bottom-40 left-20 text-4xl opacity-15 animate-float-slow" style={{animationDelay: '2.5s'}}>🗺️</div>
        
        {/* Floating treasure chests */}
        <div className="absolute top-1/4 right-1/4 text-6xl opacity-20 animate-float-slow" style={{animationDelay: '0.5s'}}>💎</div>
        <div className="absolute bottom-1/4 right-1/3 text-5xl opacity-15 animate-float" style={{animationDelay: '3.5s'}}>🏆</div>
        
        {/* Mystical symbols */}
        <div className="absolute top-10 right-1/2 text-7xl opacity-10 animate-spin-slow">✨</div>
        <div className="absolute bottom-10 left-1/2 text-6xl opacity-10 animate-spin-slow" style={{animationDelay: '2s'}}>⭐</div>
      </div>

      {/* Main content */}
      <div className="text-center space-y-8 relative z-30">
        {/* Glowing title with shadow effects */}
        <div className="space-y-4 relative">
          <div className="absolute inset-0 blur-3xl bg-orange-600 opacity-20 animate-pulse"></div>
          <h1 className="text-7xl md:text-9xl font-bold text-orange-400 tracking-wider drop-shadow-2xl relative animate-glow" style={{textShadow: '0 0 30px rgba(251, 146, 60, 0.5), 0 0 60px rgba(251, 146, 60, 0.3)'}}>
            CRYPTIC
          </h1>
          <h2 className="text-6xl md:text-8xl font-bold text-amber-300 tracking-widest drop-shadow-2xl relative animate-glow" style={{textShadow: '0 0 30px rgba(252, 211, 77, 0.5), 0 0 60px rgba(252, 211, 77, 0.3)', animationDelay: '0.5s'}}>
            HUNT
          </h2>
        </div>

        {/* Mysterious tagline with typewriter effect */}
        <div className="flex items-center justify-center gap-3">
          <span className="text-4xl animate-flicker">🔮</span>
          <p className="text-amber-200 text-xl md:text-2xl font-light tracking-wide opacity-90 animate-fade-in">
            Dare to uncover the mysteries
          </p>
          <span className="text-4xl animate-flicker" style={{animationDelay: '1s'}}>🔮</span>
        </div>

        {/* Animated enter button with glow effect */}
        <div className="pt-8 space-y-4">
          <div className="relative inline-block group">
            {/* Glowing background rings */}
            <div className="absolute inset-0 bg-orange-600 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity animate-pulse"></div>
            <div className="absolute inset-0 bg-amber-500 rounded-full blur-2xl opacity-30 group-hover:opacity-50 transition-opacity animate-pulse" style={{animationDelay: '0.5s'}}></div>
            
            <button
              onClick={() => setCurrentPage('instructions')}
              className="relative px-16 py-5 bg-gradient-to-r from-orange-600 via-amber-500 to-yellow-600 hover:from-orange-500 hover:via-amber-400 hover:to-yellow-500 text-white text-2xl font-bold rounded-full shadow-2xl transform hover:scale-110 transition-all duration-300 border-2 border-orange-400 animate-bounce-gentle"
              style={{
                boxShadow: '0 0 30px rgba(234, 88, 12, 0.5), 0 10px 40px rgba(0, 0, 0, 0.5)',
              }}
            >
              <span className="flex items-center gap-3">
                <span className="text-3xl">🚪</span>
                Enter the Hunt
                <span className="text-3xl">🚪</span>
              </span>
            </button>
          </div>
          
          {/* Mysterious hint text */}
          <p className="text-orange-300 text-sm tracking-widest animate-pulse opacity-70 mt-4">
            ⚠️ Only the brave shall proceed ⚠️
          </p>
        </div>
      </div>
    </div>
  );

  // Instructions Page
  const InstructionsPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-amber-950 via-orange-900 to-yellow-950 p-6">
      <div className="max-w-3xl mx-auto">
        <button
          onClick={() => setCurrentPage('home')}
          className="mb-6 px-4 py-2 bg-orange-800 hover:bg-orange-700 text-orange-100 rounded-lg flex items-center gap-2 transition-all"
        >
          <Home size={20} />
          Back to Home
        </button>
        
        <div className="bg-amber-900 bg-opacity-60 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-orange-700">
          <div className="flex items-center gap-3 mb-6">
            <Book className="text-orange-400" size={32} />
            <h2 className="text-4xl font-bold text-orange-300">Instructions</h2>
          </div>
          
          <div className="space-y-6 text-amber-100 text-lg leading-relaxed">
            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="font-semibold text-orange-300 mb-2">How to Play</h3>
              <p>Welcome to Cryptic Hunt! You're about to embark on a thrilling treasure hunt with 10 challenging levels.</p>
            </div>
            
            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="font-semibold text-orange-300 mb-2">The Rules</h3>
              <ul className="space-y-2 list-disc list-inside">
                <li>Scan the QR code to enter Level 1 and begin your journey</li>
                <li>Each level contains clues, riddles, images, or puzzles to solve</li>
                <li>Find the hidden QR code at each location to unlock the next level</li>
                <li>You must complete levels in order - no skipping ahead</li>
                <li>Once you enter Level 1, you cannot go back</li>
                <li>Your progress is automatically saved</li>
              </ul>
            </div>
            
            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="font-semibold text-orange-300 mb-2">Tips</h3>
              <ul className="space-y-2 list-disc list-inside">
                <li>Read clues carefully - every word matters</li>
                <li>Look around your environment for hidden codes</li>
                <li>Work as a team and share your observations</li>
                <li>Think outside the box - solutions aren't always obvious</li>
              </ul>
            </div>
            
            <div className="bg-orange-800 bg-opacity-30 p-4 rounded-lg mt-6">
              <p className="text-center font-semibold text-orange-200">
                Ready to begin? Scan the entry QR code to start Level 1!
              </p>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <button
              onClick={() => {
                startScanning();
              }}
              className="px-10 py-4 bg-orange-600 hover:bg-orange-500 text-white text-xl font-semibold rounded-lg shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              Scan Entry QR Code
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Level Page
  const LevelPage = ({ levelNum }: { levelNum: number }) => {
    const content = levelContent[levelNum];
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-950 via-orange-900 to-yellow-950 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6 flex justify-between items-center">
            <div className="text-orange-300 font-semibold text-lg">
              Level {levelNum} of 10
            </div>
            <div className="flex gap-2">
              {[...Array(10)].map((_, i) => (
                <div
                  key={i}
                  className={`w-3 h-3 rounded-full ${
                    i < levelNum ? 'bg-orange-400' : 'bg-amber-800'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="bg-amber-900 bg-opacity-70 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-orange-700">
            <h2 className="text-4xl font-bold text-orange-300 mb-6 text-center">
              {content.title}
            </h2>

            {content.image && (
              <div className="mb-8 rounded-lg overflow-hidden border-4 border-orange-600">
                <img src={content.image} alt="Clue" className="w-full" />
              </div>
            )}

            <div className="bg-amber-950 bg-opacity-50 rounded-xl p-6 mb-8 border border-orange-600">
              <div className="flex items-start gap-4">
                <div className="text-orange-400 text-6xl font-serif">"</div>
                <p className="text-amber-100 text-xl leading-relaxed pt-3">
                  {content.clue}
                </p>
              </div>
            </div>

            <div className="bg-amber-800 bg-opacity-50 rounded-xl p-6 mb-6">
              <h3 className="text-orange-300 font-semibold text-lg mb-3">
                Your Task:
              </h3>
              <p className="text-amber-100 mb-4">
                Solve the clue above to find the next QR code location. Once you find it, scan to proceed to the next level.
              </p>
            </div>

            <div className="text-center">
              <button
                onClick={startScanning}
                className="px-10 py-4 bg-orange-600 hover:bg-orange-500 text-white text-xl font-semibold rounded-lg shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-3 mx-auto"
              >
                <Camera size={24} />
                Scan Next QR Code
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // End Page
  const EndPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-amber-950 via-orange-900 to-yellow-950 flex items-center justify-center p-4">
      <div className="text-center space-y-8 max-w-2xl">
        <CheckCircle className="mx-auto text-orange-400" size={120} />
        <h1 className="text-6xl md:text-7xl font-bold text-orange-300 tracking-wide">
          CONGRATULATIONS!
        </h1>
        <p className="text-amber-200 text-2xl leading-relaxed">
          You've successfully completed the Cryptic Hunt! Your wit, determination, and teamwork have led you through all 10 challenges.
        </p>
        <div className="bg-amber-900 bg-opacity-60 backdrop-blur-sm rounded-2xl p-8 border border-orange-700">
          <p className="text-amber-100 text-xl">
            The treasure was the journey, the friends you made, and the mysteries you unraveled together.
          </p>
        </div>
        <button
          onClick={() => {
            localStorage.removeItem('crypticProgress');
            setUnlockedLevel(0);
            setCurrentPage('home');
          }}
          className="px-10 py-4 bg-orange-600 hover:bg-orange-500 text-white text-xl font-semibold rounded-lg shadow-xl transform hover:scale-105 transition-all duration-300"
        >
          Play Again
        </button>
      </div>
    </div>
  );

  // Scanner Modal
  const ScannerModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
      <div className="bg-amber-900 rounded-2xl p-6 max-w-lg w-full">
        <h3 className="text-2xl font-bold text-orange-300 mb-4 text-center">
          Scan QR Code
        </h3>
        
        <div className="bg-black rounded-lg overflow-hidden mb-4 aspect-square">
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            playsInline
          />
          <canvas ref={canvasRef} className="hidden" />
        </div>

        <p className="text-amber-200 text-center mb-4">
          Point your camera at the QR code
        </p>

        <div className="flex gap-3">
          <button
            onClick={stopScanning}
            className="flex-1 px-6 py-3 bg-amber-700 hover:bg-amber-600 text-amber-100 rounded-lg font-semibold transition-all"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );

  // Render current page
  const renderPage = () => {
    if (currentPage === 'home') return <HomePage />;
    if (currentPage === 'instructions') return <InstructionsPage />;
    if (currentPage === 'end') return <EndPage />;
    if (currentPage.startsWith('level')) {
      const levelNum = parseInt(currentPage.replace('level', ''));
      return <LevelPage levelNum={levelNum} />;
    }
    return <HomePage />;
  };

  return (
    <>
      {renderPage()}
      {scanning && <ScannerModal />}
    </>
  );
};

export default Index;
