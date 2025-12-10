import { Wallet, History, Zap, ScanLine, Smartphone } from 'lucide-react';
import { useState } from 'react';

export default function AppShowcase() {
  const [activeTab, setActiveTab] = useState(0);

  const features = [
    {
      icon: Wallet,
      title: 'Wallet Balance',
      description: 'Track your balance in real-time with instant updates',
    },
    {
      icon: History,
      title: 'Transaction History',
      description: 'View detailed history of all your transactions',
    },
    {
      icon: Zap,
      title: 'Quick Pay',
      description: 'Pay your favorite contacts with a single tap',
    },
    {
      icon: ScanLine,
      title: 'Scan & Pay',
      description: 'Scan QR codes to make instant payments',
    },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Powerful Features at Your Fingertips
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience the most intuitive and feature-rich wallet app designed for everyone
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="absolute inset-0 bg-gradient-to-br from-[#0066FF]/20 to-[#00C2FF]/20 rounded-3xl blur-3xl"></div>

            <div className="relative bg-white rounded-3xl shadow-2xl p-8 mx-auto max-w-sm">
              <div className="bg-gradient-to-br from-[#0066FF] to-[#00C2FF] rounded-2xl p-6 mb-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="text-white">
                    <p className="text-sm opacity-90 mb-1">Total Balance</p>
                    <p className="text-3xl font-bold">₹45,230.00</p>
                  </div>
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Wallet className="w-6 h-6 text-white" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
                    <p className="text-xs text-white/80 mb-1">Income</p>
                    <p className="text-lg font-bold text-white">+₹12,500</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
                    <p className="text-xs text-white/80 mb-1">Expenses</p>
                    <p className="text-lg font-bold text-white">-₹8,270</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-green-600 font-bold">↓</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Received from John</p>
                      <p className="text-xs text-gray-500">Today, 2:30 PM</p>
                    </div>
                  </div>
                  <p className="font-bold text-green-600">+₹2,500</p>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Smartphone className="w-5 h-5 text-[#0066FF]" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Mobile Recharge</p>
                      <p className="text-xs text-gray-500">Today, 11:45 AM</p>
                    </div>
                  </div>
                  <p className="font-bold text-gray-900">-₹499</p>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                      <Zap className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Electricity Bill</p>
                      <p className="text-xs text-gray-500">Yesterday, 6:20 PM</p>
                    </div>
                  </div>
                  <p className="font-bold text-gray-900">-₹1,850</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6 order-1 lg:order-2">
            {features.map((feature, index) => (
              <div
                key={index}
                onClick={() => setActiveTab(index)}
                className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                  activeTab === index
                    ? 'bg-gradient-to-br from-[#0066FF] to-[#00C2FF] text-white shadow-2xl scale-105'
                    : 'bg-white text-gray-900 hover:shadow-lg'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
                      activeTab === index
                        ? 'bg-white/20 backdrop-blur-sm'
                        : 'bg-gradient-to-br from-[#0066FF] to-[#00C2FF]'
                    }`}
                  >
                    <feature.icon
                      className={`w-6 h-6 ${
                        activeTab === index ? 'text-white' : 'text-white'
                      }`}
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p
                      className={
                        activeTab === index ? 'text-blue-50' : 'text-gray-600'
                      }
                    >
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
