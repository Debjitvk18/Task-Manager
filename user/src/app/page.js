"use client";
import { useEffect, useState } from 'react';
import { CheckCircle, Users, Target, TrendingUp, Menu, X, ArrowRight, Zap, Shield, Globe } from 'lucide-react';
import Link from 'next/link';
function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-rose-500 to-orange-500 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Workflow</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-600 hover:text-gray-900 transition-colors">Features</a>
              <a href="#solutions" className="text-gray-600 hover:text-gray-900 transition-colors">Solutions</a>
              <a href="#pricing" className="text-gray-600 hover:text-gray-900 transition-colors">Pricing</a>
              <a href="#contact" className="text-gray-600 hover:text-gray-900 transition-colors">Contact</a>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <Link href='/login'>
                <button className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
                  Login
                </button>
              </Link>
              <Link href='/register'>
                   <button className="px-5 py-2.5 bg-rose-500 text-white rounded-lg font-medium hover:bg-rose-600 transition-all hover:shadow-lg hover:shadow-rose-500/30">
                Get Started
              </button>
              </Link>
          
            </div>

            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white">
            <div className="px-4 py-6 space-y-4">
              <a href="#features" className="block text-gray-600 hover:text-gray-900 py-2">Features</a>
              <a href="#solutions" className="block text-gray-600 hover:text-gray-900 py-2">Solutions</a>
              <a href="#pricing" className="block text-gray-600 hover:text-gray-900 py-2">Pricing</a>
              <a href="#contact" className="block text-gray-600 hover:text-gray-900 py-2">Contact</a>
              <div className="pt-4 space-y-3">
                <button className="w-full text-center text-gray-700 hover:text-gray-900 font-medium py-2">
                  Login
                </button>
                <button className="w-full px-5 py-2.5 bg-rose-500 text-white rounded-lg font-medium hover:bg-rose-600 transition-colors">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="pt-16">
        <section className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-orange-50 to-amber-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-gray-100">
                  <Zap className="w-4 h-4 text-rose-500" />
                  <span className="text-sm font-medium text-gray-700">The #1 work management platform</span>
                </div>

                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                  Move work <span className="text-rose-500">forward</span>
                </h1>

                <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
                  Organize your team's work, from daily tasks to strategic initiatives. Connect all your work in one place.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="px-8 py-4 bg-rose-500 text-white rounded-lg font-semibold text-lg hover:bg-rose-600 transition-all hover:shadow-xl hover:shadow-rose-500/30 flex items-center justify-center gap-2 group">
                    Get Started Free
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button className="px-8 py-4 bg-white text-gray-800 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-all shadow-md border border-gray-200">
                    See How It Works
                  </button>
                </div>

                <p className="text-sm text-gray-500">
                  Free forever. No credit card required.
                </p>
              </div>

              <div className="relative hidden lg:block">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-rose-400/20 to-orange-400/20 rounded-3xl blur-3xl"></div>
                  <div className="relative bg-white rounded-2xl shadow-2xl p-8 space-y-6 border border-gray-100">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-gray-900">Project Timeline</h3>
                      <div className="flex gap-2">
                        <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center">
                          <span className="text-xs font-medium text-rose-600">4</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {[
                        { title: 'Design review meeting', status: 'done', color: 'bg-green-500' },
                        { title: 'Update marketing materials', status: 'done', color: 'bg-green-500' },
                        { title: 'Launch campaign planning', status: 'progress', color: 'bg-rose-500' },
                        { title: 'Q4 strategy session', status: 'pending', color: 'bg-gray-300' },
                      ].map((task, idx) => (
                        <div key={idx} className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                          <div className={`w-5 h-5 rounded ${task.color} flex items-center justify-center`}>
                            {task.status === 'done' && <CheckCircle className="w-3 h-3 text-white" />}
                          </div>
                          <span className="flex-1 text-gray-700">{task.title}</span>
                          <div className="flex -space-x-2">
                            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white"></div>
                            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 border-2 border-white"></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="py-20 sm:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
                Everything your team needs to succeed
              </h2>
              <p className="text-xl text-gray-600">
                Powerful features that help teams stay aligned and deliver results faster.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: Target,
                  title: 'Clear Goals',
                  description: 'Set objectives and track progress with complete visibility across all work.',
                  color: 'text-rose-500',
                  bg: 'bg-rose-50'
                },
                {
                  icon: Users,
                  title: 'Team Collaboration',
                  description: 'Keep everyone in sync with real-time updates and seamless communication.',
                  color: 'text-orange-500',
                  bg: 'bg-orange-50'
                },
                {
                  icon: TrendingUp,
                  title: 'Advanced Reporting',
                  description: 'Get insights into team performance and make data-driven decisions.',
                  color: 'text-amber-500',
                  bg: 'bg-amber-50'
                },
                {
                  icon: Zap,
                  title: 'Workflow Automation',
                  description: 'Automate routine tasks and focus on work that matters most.',
                  color: 'text-rose-500',
                  bg: 'bg-rose-50'
                },
                {
                  icon: Shield,
                  title: 'Enterprise Security',
                  description: 'Bank-level security with advanced permissions and data protection.',
                  color: 'text-orange-500',
                  bg: 'bg-orange-50'
                },
                {
                  icon: Globe,
                  title: 'Global Scale',
                  description: 'Scale from small teams to enterprise organizations worldwide.',
                  color: 'text-amber-500',
                  bg: 'bg-amber-50'
                }
              ].map((feature, idx) => (
                <div key={idx} className="group p-8 rounded-2xl hover:bg-gray-50 transition-all duration-300 hover:shadow-lg cursor-pointer">
                  <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                    <feature.icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-28 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-4xl mx-auto space-y-8">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Join over 100,000 teams worldwide
              </h2>
              <p className="text-xl text-gray-300">
                From startups to Fortune 500 companies, teams trust Workflow to deliver results.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <button className="px-8 py-4 bg-white text-gray-900 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all shadow-xl flex items-center justify-center gap-2 group">
                  Start Free Trial
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-8 py-4 bg-transparent text-white rounded-lg font-semibold text-lg hover:bg-white/10 transition-all border-2 border-white">
                  Contact Sales
                </button>
              </div>
            </div>
          </div>
        </section>

        <footer className="bg-gray-50 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-rose-500 to-orange-500 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xl font-bold text-gray-900">Workflow</span>
                </div>
                <p className="text-gray-600 text-sm">
                  Empowering teams to achieve more together.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Product</h4>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li><a href="#" className="hover:text-gray-900 transition-colors">Features</a></li>
                  <li><a href="#" className="hover:text-gray-900 transition-colors">Pricing</a></li>
                  <li><a href="#" className="hover:text-gray-900 transition-colors">Security</a></li>
                  <li><a href="#" className="hover:text-gray-900 transition-colors">Enterprise</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li><a href="#" className="hover:text-gray-900 transition-colors">About</a></li>
                  <li><a href="#" className="hover:text-gray-900 transition-colors">Careers</a></li>
                  <li><a href="#" className="hover:text-gray-900 transition-colors">Blog</a></li>
                  <li><a href="#" className="hover:text-gray-900 transition-colors">Press</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Support</h4>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li><a href="#" className="hover:text-gray-900 transition-colors">Help Center</a></li>
                  <li><a href="#" className="hover:text-gray-900 transition-colors">Contact Us</a></li>
                  <li><a href="#" className="hover:text-gray-900 transition-colors">API Docs</a></li>
                  <li><a href="#" className="hover:text-gray-900 transition-colors">Community</a></li>
                </ul>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="text-sm text-gray-500">
                © 2024 Workflow. All rights reserved.
              </p>
              <div className="flex gap-6 text-sm text-gray-500">
                <a href="#" className="hover:text-gray-900 transition-colors">Privacy</a>
                <a href="#" className="hover:text-gray-900 transition-colors">Terms</a>
                <a href="#" className="hover:text-gray-900 transition-colors">Cookies</a>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default Home;
