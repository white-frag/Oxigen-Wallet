import { ArrowRight, Download } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative md:min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0066FF] via-[#0080FF] to-[#00C2FF]">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#00C2FF] rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 py-12 md:py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="text-white space-y-8 animate-fade-in">
            <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-4">
              Trusted by 10M+ users
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold leading-tight">
              A Smarter, Faster Way to Pay
            </h1>

            <p className="text-base sm:text-lg lg:text-2xl text-blue-50 leading-relaxed">
              Digital payments, recharges, money transfers, and secure wallet services — redesigned for the modern user.
            </p>

            <div className="hidden sm:flex flex-col sm:flex-row gap-4 pt-4">
              <button className="group w-full sm:w-auto px-6 sm:px-8 py-4 bg-white text-[#0066FF] rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all duration-300 flex items-center justify-center gap-2 shadow-2xl hover:shadow-3xl hover:scale-105">
                Get Started
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button className="group w-full sm:w-auto px-6 sm:px-8 py-4 bg-white/10 backdrop-blur-md text-white rounded-xl font-semibold text-lg hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2 border-2 border-white/30 hover:scale-105">
                <Download className="w-5 h-5" />
                Download App
              </button>
            </div>
          </div>

          <div className="relative lg:h-[600px] animate-slide-up">
            <div className="relative z-10 bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
              <div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">Wallet Balance</p>
                    <p className="text-2xl md:text-3xl font-bold text-gray-900 mt-1">₹25,450.00</p>
                  </div>
                  <div className="w-16 h-16 bg-gradient-to-br from-[#0066FF] to-[#00C2FF] rounded-2xl flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
                      <svg className="w-5 h-5 text-[#0066FF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">Add Money</p>
                  </div>

                  <div className="bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
                    <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center mb-3">
                      <svg className="w-5 h-5 text-[#00C2FF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">Send Money</p>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-xl p-4">
                  <p className="text-xs text-gray-600 mb-2">Recent Transaction</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <span className="text-green-600 font-bold">✓</span>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Mobile Recharge</p>
                        <p className="text-xs text-gray-500">2 minutes ago</p>
                      </div>
                    </div>
                    <p className="font-bold text-gray-900">-₹299</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile CTAs placed below the wallet card */}
          <div className="flex sm:hidden flex-col gap-4 mt-6">
            <button className="group w-full px-6 py-4 bg-white text-[#0066FF] rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all duration-300 flex items-center justify-center gap-2 shadow-2xl hover:shadow-3xl hover:scale-105">
              Get Started
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button className="group w-full px-6 py-4 bg-white/10 backdrop-blur-md text-white rounded-xl font-semibold text-lg hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2 border-2 border-white/30 hover:scale-105">
              <Download className="w-5 h-5" />
              Download App
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full text-white">
          <path fill="currentColor" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
        </svg>
      </div>
    </section>
  );
}
