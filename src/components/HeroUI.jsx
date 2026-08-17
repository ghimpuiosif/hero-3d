import React from 'react';

export default function HeroUI() {
  return (
    <div className="relative z-10 pointer-events-none flex flex-col w-full">
      {/* Hero Section */}
      <section id="hero" className="h-screen flex flex-col justify-between p-8 md:p-12">
        {/* Header */}
        <header className="flex justify-between items-center w-full max-w-7xl mx-auto pointer-events-auto">
          <div className="text-2xl font-bold tracking-tighter">KINETIC</div>
          <nav className="flex space-x-6 text-sm font-medium">
            <a href="#" className="hover:text-white text-slate-400 transition-colors">Works</a>
            <a href="#" className="hover:text-white text-slate-400 transition-colors">Studio</a>
            <a href="#" className="hover:text-white text-slate-400 transition-colors">Contact</a>
          </nav>
        </header>

        {/* Main Content */}
        <main className="flex flex-col items-center justify-center text-center h-full pointer-events-auto">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-500 drop-shadow-lg">
            PRECISION <br /> IN MOTION
          </h1>
          <p className="text-lg md:text-xl max-w-lg text-slate-300 mb-10 drop-shadow-md">
            Experience the intersection of physics and design. Move your mouse to interact with the environment.
          </p>
          <button className="px-8 py-4 bg-white text-slate-900 font-bold rounded-full shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_rgba(255,255,255,0.5)] transition-all transform hover:scale-105 active:scale-95">
            Explore Now
          </button>
        </main>

        {/* Footer info */}
        <footer className="w-full max-w-7xl mx-auto flex justify-between items-end text-xs text-slate-500 font-mono tracking-widest uppercase pointer-events-auto">
          <div>R3F / Rapier / Tailwind</div>
          <div>Scroll to Discover ↓</div>
        </footer>
      </section>

      {/* About Section */}
      <section id="about" className="h-[150vh] flex flex-col items-center justify-start pt-32 p-8 md:p-12">
        <div className="max-w-4xl mx-auto text-center pointer-events-auto">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white">Shifting Perspectives</h2>
          <p className="text-xl text-slate-400">
            As you scroll, the physics engine responds. Notice how the glass spheres shift their trajectory and properties, creating a continuous narrative flow.
          </p>
        </div>
      </section>
    </div>
  );
}
