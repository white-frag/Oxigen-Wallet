import { Download, MessageCircle } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#0066FF]/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#00C2FF]/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="relative bg-gradient-to-br from-[#0066FF] via-[#0080FF] to-[#00C2FF] rounded-3xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-10 right-10 w-64 h-64 bg-white rounded-full blur-2xl"></div>
              <div className="absolute bottom-10 left-10 w-64 h-64 bg-white rounded-full blur-2xl"></div>
            </div>

            <div className="relative p-12 lg:p-16 text-center text-white">
              <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-6">
                Get Started Today
              </div>

              <h2 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
                Experience the New Oxigen Wallet
              </h2>

              <p className="text-xl lg:text-2xl text-blue-50 mb-12 max-w-3xl mx-auto leading-relaxed">
                Join millions of users who trust Oxigen Wallet for their daily transactions. Download now and get exclusive rewards!
              </p>

              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8">
                <button className="group px-8 py-4 bg-white text-[#0066FF] rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all duration-300 flex items-center gap-3 shadow-2xl hover:scale-105">
                  <Download className="w-6 h-6" />
                  Download Android
                  <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                </button>

                <button className="group px-8 py-4 bg-white/10 backdrop-blur-md text-white rounded-xl font-semibold text-lg hover:bg-white/20 transition-all duration-300 flex items-center gap-3 border-2 border-white/30 hover:scale-105">
                  <MessageCircle className="w-6 h-6" />
                  Contact Team for Demo
                </button>
              </div>

              <div className="flex flex-wrap gap-8 justify-center items-center pt-8 border-t border-white/20">
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-green-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-blue-50">No setup fees</span>
                </div>

                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-green-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-blue-50">Instant activation</span>
                </div>

                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-green-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-blue-50">24/7 support</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 text-center border border-blue-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-gradient-to-br from-[#0066FF] to-[#00C2FF] rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Cashback Rewards</h3>
              <p className="text-sm text-gray-600">Earn up to 5% cashback on every transaction</p>
            </div>

            <div className="bg-gradient-to-br from-cyan-50 to-white rounded-2xl p-6 text-center border border-cyan-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-gradient-to-br from-[#0066FF] to-[#00C2FF] rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Zero Charges</h3>
              <p className="text-sm text-gray-600">No hidden fees on money transfers</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 text-center border border-blue-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-gradient-to-br from-[#0066FF] to-[#00C2FF] rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Quick Support</h3>
              <p className="text-sm text-gray-600">Resolve queries within minutes</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
