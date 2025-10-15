import { useState, useEffect } from 'react';

const BackgroundSlideshow = () => {
  const [bgIndex, setBgIndex] = useState(0);

  const backgrounds = [
    'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=2000',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2000',
    'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2000',
    'https://images.unsplash.com/photo-1476820865390-c52aeebb9891?q=80&w=2000',
    'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2000',
    'https://images.unsplash.com/photo-1542224126-4e1ed3b6ef86?q=80&w=2000',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % backgrounds.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {backgrounds.map((bg, index) => (
        <div
          key={index}
          className="absolute inset-0 transition-opacity duration-[2000ms]"
          style={{
            backgroundImage: `url(${bg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
            opacity: bgIndex === index ? 1 : 0,
            zIndex: 0
          }}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-[hsl(var(--mystery-dark))]/60 to-black/80 z-10" />
      <div className="absolute inset-0 bg-black/40 z-10" />
    </>
  );
};

export default BackgroundSlideshow;
