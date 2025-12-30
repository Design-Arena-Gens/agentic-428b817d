export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-dark-900 via-dark-900 to-dark-800 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/30 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary-600/20 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 py-12 md:py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-gray-100 to-primary-400 bg-clip-text text-transparent leading-tight">
            Welcome to Gamting Casino
          </h1>

          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Experience premium gaming with 500+ slots, live dealers, and sports betting.
            Get started with our generous welcome bonus!
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button className="px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 rounded-xl text-lg font-bold transition-all shadow-2xl shadow-primary-500/30 hover:scale-105 w-full sm:w-auto">
              Claim Welcome Bonus
            </button>
            <button className="px-8 py-4 bg-dark-800 hover:bg-dark-700 border border-dark-700 rounded-xl text-lg font-semibold transition-all w-full sm:w-auto">
              Explore Games
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            <div className="p-4 bg-dark-800/50 backdrop-blur-sm rounded-lg border border-dark-700">
              <div className="text-2xl md:text-3xl font-bold text-primary-500 mb-1">500+</div>
              <div className="text-xs md:text-sm text-gray-400">Casino Games</div>
            </div>
            <div className="p-4 bg-dark-800/50 backdrop-blur-sm rounded-lg border border-dark-700">
              <div className="text-2xl md:text-3xl font-bold text-primary-500 mb-1">24/7</div>
              <div className="text-xs md:text-sm text-gray-400">Live Support</div>
            </div>
            <div className="p-4 bg-dark-800/50 backdrop-blur-sm rounded-lg border border-dark-700">
              <div className="text-2xl md:text-3xl font-bold text-primary-500 mb-1">Fast</div>
              <div className="text-xs md:text-sm text-gray-400">Withdrawals</div>
            </div>
            <div className="p-4 bg-dark-800/50 backdrop-blur-sm rounded-lg border border-dark-700">
              <div className="text-2xl md:text-3xl font-bold text-primary-500 mb-1">100%</div>
              <div className="text-xs md:text-sm text-gray-400">Secure</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
