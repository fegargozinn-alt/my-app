import Image from "next/image";
import Sigilos from "./components/Sigilos";

export default function Home() {
  return (
    <>
      <Sigilos />
      
      <main
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6"
        style={{ fontFamily: '"SigilosConhecimento", "Segoe UI Symbol", sans-serif' }}
      >
        <div className="text-center max-w-2xl">
          <h1 className="text-6xl font-bold mb-6 text-yellow-400 drop-shadow-lg" style={{
            textShadow: '0 0 20px rgba(255, 215, 0, 0.8), 0 0 40px rgba(255, 215, 0, 0.4)'
          }}>
            ORDEM PARANORMAL
          </h1>
          
          <div className="mb-8 text-lg text-gray-300 leading-relaxed">
            <p className="mb-4">
              Bem-vindo ao reino do paranormal, onde o conhecimento ancestral flui através dos sigilos.
            </p>
            <p className="mb-4 text-yellow-300">
              Os segredos do universo aguardam aqueles dignos de desvendá-los.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="p-6 border border-yellow-400/30 rounded-lg bg-black/50 hover:bg-black/70 transition backdrop-blur-sm" style={{
              boxShadow: '0 0 20px rgba(255, 215, 0, 0.2), inset 0 0 20px rgba(255, 215, 0, 0.05)'
            }}>
              <h2 className="text-yellow-400 text-xl font-bold mb-3">Conhecimento</h2>
              <p className="text-gray-400">Desvende os mistérios através dos sigilos do conhecimento</p>
            </div>

            <div className="p-6 border border-yellow-400/30 rounded-lg bg-black/50 hover:bg-black/70 transition backdrop-blur-sm" style={{
              boxShadow: '0 0 20px rgba(255, 215, 0, 0.2), inset 0 0 20px rgba(255, 215, 0, 0.05)'
            }}>
              <h2 className="text-yellow-400 text-xl font-bold mb-3">Poder</h2>
              <p className="text-gray-400">Canalize a energia mística dos paranormais</p>
            </div>

            <div className="p-6 border border-yellow-400/30 rounded-lg bg-black/50 hover:bg-black/70 transition backdrop-blur-sm" style={{
              boxShadow: '0 0 20px rgba(255, 215, 0, 0.2), inset 0 0 20px rgba(255, 215, 0, 0.05)'
            }}>
              <h2 className="text-yellow-400 text-xl font-bold mb-3">Mistério</h2>
              <p className="text-gray-400">Explore o desconhecido e transcenda os limites</p>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
