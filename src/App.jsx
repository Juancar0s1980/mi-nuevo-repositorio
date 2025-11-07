import React, { useState } from 'react';
import { Swords, Shield, Trophy, Users, ChevronDown, Menu, X, Crown, Zap, Star } from 'lucide-react';

export default function ClashRoyaleLanding() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cards = [
    { name: 'Mago', rarity: 'Rara', elixir: 5, icon: '🧙‍♂️' },
    { name: 'P.E.K.K.A', rarity: 'Épica', elixir: 7, icon: '🤖' },
    { name: 'Gigante', rarity: 'Rara', elixir: 5, icon: '💪' },
    { name: 'Bruja', rarity: 'Épica', elixir: 5, icon: '🧙‍♀️' },
  ];

  const features = [
    { icon: <Swords className="w-8 h-8" />, title: 'Batallas Épicas', desc: 'Enfrenta a jugadores de todo el mundo en duelos 1v1' },
    { icon: <Shield className="w-8 h-8" />, title: 'Estrategia Real', desc: 'Crea mazos únicos y domina el campo de batalla' },
    { icon: <Trophy className="w-8 h-8" />, title: 'Torneos', desc: 'Participa en eventos y gana recompensas increíbles' },
    { icon: <Users className="w-8 h-8" />, title: 'Clanes', desc: 'Únete a un clan y lucha junto a tus amigos' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 via-purple-900 to-indigo-900 text-white">
      {/* Navbar */}
      <nav className="fixed w-full bg-black/30 backdrop-blur-md z-50 border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Crown className="w-8 h-8 text-yellow-400" />
              <span className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                CLASH ROYALE
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="hover:text-yellow-400 transition">Inicio</a>
              <a href="#features" className="hover:text-yellow-400 transition">Características</a>
              <a href="#cards" className="hover:text-yellow-400 transition">Cartas</a>
              <a href="#download" className="hover:text-yellow-400 transition">Descargar</a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4">
              <a href="#home" className="block py-2 hover:text-yellow-400">Inicio</a>
              <a href="#features" className="block py-2 hover:text-yellow-400">Características</a>
              <a href="#cards" className="block py-2 hover:text-yellow-400">Cartas</a>
              <a href="#download" className="block py-2 hover:text-yellow-400">Descargar</a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-yellow-500/20 px-4 py-2 rounded-full mb-6 border border-yellow-500/50">
            <Star className="w-5 h-5 text-yellow-400" />
            <span className="text-sm font-semibold">¡Nueva Temporada Disponible!</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            Entra a la
            <span className="block bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
              ARENA
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Duelos estratégicos en tiempo real. Colecciona cartas, mejora tropas y domina las arenas.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://play.google.com/store/apps/details?id=com.supercell.clashroyale&hl=en-US&pli=1"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 px-8 py-4 rounded-full font-bold text-lg transition transform hover:scale-105 shadow-lg shadow-orange-500/50"
            >
              Jugar Ahora
            </a>
            <a
            href='https://www.youtube.com/watch?v=0Cj86Q_I7zU\'
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white/10 hover:bg-white/20 backdrop-blur-sm px-8 py-4 rounded-full font-bold text-lg transition border border-white/30">
              Ver Tráiler
            </a>
          </div>

          <div className="mt-12 animate-bounce">
            <ChevronDown className="w-8 h-8 mx-auto text-yellow-400" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-black/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2">100M+</div>
              <div className="text-gray-400">Jugadores</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2">109</div>
              <div className="text-gray-400">Cartas Únicas</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2">20+</div>
              <div className="text-gray-400">Arenas</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2">24/7</div>
              <div className="text-gray-400">Batallas</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            ¿Por qué Clash Royale?
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
            Experimenta la combinación perfecta entre estrategia y acción
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-purple-500/20 hover:border-yellow-500/50 transition transform hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20"
              >
                <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 w-16 h-16 rounded-xl flex items-center justify-center mb-4 text-yellow-400">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cards Section */}
      <section id="cards" className="py-20 px-4 bg-gradient-to-b from-transparent to-black/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Cartas Legendarias
          </h2>
          <p className="text-center text-gray-400 mb-12">
            Descubre y colecciona más de 100 cartas únicas
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {cards.map((card, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-purple-900/50 to-blue-900/50 p-6 rounded-2xl border-2 border-purple-500/30 hover:border-yellow-500 transition transform hover:scale-105 hover:rotate-2"
              >
                <div className="text-6xl text-center mb-4">{card.icon}</div>
                <h3 className="text-xl font-bold text-center mb-2">{card.name}</h3>
                <div className="flex justify-between items-center text-sm">
                  <span className="bg-purple-500/30 px-3 py-1 rounded-full">{card.rarity}</span>
                  <span className="flex items-center">
                    <Zap className="w-4 h-4 text-yellow-400 mr-1" />
                    {card.elixir}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="download" className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-purple-600/20 to-blue-600/20 backdrop-blur-sm p-12 rounded-3xl border border-purple-500/30">
          <Trophy className="w-16 h-16 mx-auto mb-6 text-yellow-400" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            ¡Únete a la Batalla!
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Descarga ahora y obtén un cofre de bienvenida gratis
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
            href="https://apps.apple.com/es/app/clash-royale/id1053012308"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-black hover:bg-gray-900 px-8 py-4 rounded-full font-bold text-lg transition flex items-center justify-center space-x-2">
              <span>📱</span>
              <span>App Store</span>
            </a>
            <a 
            href="https://play.google.com/store/apps/details?id=com.supercell.clashroyale&hl=en-US&pli=1"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 hover:bg-green-700 px-8 py-4 rounded-full font-bold text-lg transition flex items-center justify-center space-x-2">
              <span>🤖</span>
              <span>Google Play</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/50 backdrop-blur-sm py-8 px-4 border-t border-purple-500/20">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Crown className="w-6 h-6 text-yellow-400" />
            <span className="font-bold text-xl">CLASH ROYALE</span>
          </div>
          <p className="text-gray-400 text-sm">
            © 2025 Clash Royale. Todos los derechos reservados.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Landing page demo - Proyecto educativo
          </p>
        </div>
      </footer>
    </div>
  );
}