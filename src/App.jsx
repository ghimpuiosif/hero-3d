import React from 'react';
import { ReactLenis } from 'lenis/react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import LineComponent from './components/LineComponent';

function App() {
  return (
    <ReactLenis root options={{ lerp: 0.05, smoothWheel: true }}>
      <div className="relative w-full bg-[#0a0a0a] text-slate-100 font-sans">
        {/* 3D Canvas Background */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <Canvas
            camera={{ position: [0, 0, 15], fov: 45 }}
            dpr={[1, 2]}
            gl={{ antialias: true, alpha: true }}
          >
            <ambientLight intensity={0.5} />
            <LineComponent />
            <Environment preset="city" />
          </Canvas>
        </div>

        {/* HTML UI Overlay */}
        <div className="relative z-10 flex flex-col w-full">
          {/* Section 1 */}
          <section className="min-h-[100vh] flex flex-col items-center justify-center p-8 text-center">
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400">
              THE GLOW
            </h1>
            <p className="max-w-2xl text-lg md:text-xl text-slate-400 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
          </section>

          {/* Section 2 */}
          <section className="min-h-[100vh] flex flex-col items-start justify-center p-8 md:p-24">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white max-w-xl">
              Fluid Motion
            </h2>
            <p className="max-w-xl text-lg text-slate-400 leading-relaxed">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem.
            </p>
          </section>

          {/* Section 3 */}
          <section className="min-h-[100vh] flex flex-col items-end justify-center p-8 md:p-24 text-right">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white max-w-xl">
              GPU Bound
            </h2>
            <p className="max-w-xl text-lg text-slate-400 leading-relaxed">
              Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.
            </p>
          </section>

          {/* Section 4 */}
          <section className="min-h-[100vh] flex flex-col items-center justify-center p-8 text-center">
            <h2 className="text-5xl md:text-7xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-t from-cyan-400 to-blue-600">
              End of Line.
            </h2>
            <p className="max-w-2xl text-lg text-slate-400 leading-relaxed mb-12">
              Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur.
            </p>
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="px-8 py-4 bg-transparent border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black font-bold rounded-full transition-all duration-300"
            >
              Return to Top
            </button>
          </section>
        </div>
      </div>
    </ReactLenis>
  );
}

export default App;
