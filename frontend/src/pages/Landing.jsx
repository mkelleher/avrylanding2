import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { Home, Shield, Sparkles, DollarSign, Play } from 'lucide-react';
import { toast } from 'sonner';

const Landing = () => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    
    if (!email) {
      setEmailError('Email is required');
      return;
    }
    
    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address');
      return;
    }
    
    setEmailError('');
    toast.success('Thank you! You\'re on the list for commission-free homebuying.');
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <header className="py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-forest-dark rounded-sm"></div>
            <div className="w-3 h-3 bg-forest-dark rounded-full"></div>
            <div className="w-3 h-3 bg-forest-dark" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}></div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-neutral-900 mb-6 leading-tight">
            Say goodbye to wasteful fees. Say hello to the future of homebuying.
          </h1>
          <p className="text-xl md:text-2xl text-neutral-500 mb-12 max-w-3xl mx-auto">
            Avry is your AI guide to making state-compliant, commission-free offers on homes and apartments.
          </p>
          
          <form onSubmit={handleEmailSubmit} className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto items-center justify-center">
            <div className="flex-1 w-full sm:w-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError('');
                }}
                className="h-14 px-6 text-lg bg-white border-2 border-neutral-200 focus:border-forest-medium transition-colors"
              />
              {emailError && <p className="text-red-500 text-sm mt-2 text-left">{emailError}</p>}
            </div>
            <Button 
              type="submit"
              className="h-14 px-8 text-lg bg-forest-dark hover:bg-forest-medium transition-all duration-300 transform hover:scale-105 whitespace-nowrap"
            >
              Become a founding rebel and earn unlimited commission-free offers for life
            </Button>
          </form>
        </div>
      </section>

      {/* Video Placeholder Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="relative bg-neutral-200 rounded-2xl overflow-hidden aspect-video group cursor-pointer hover:shadow-2xl transition-shadow duration-500">
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-neutral-100 to-neutral-300">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-full shadow-xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Play className="w-10 h-10 text-forest-dark ml-1" fill="currentColor" />
                </div>
                <h2 className="text-8xl md:text-9xl font-bold text-white opacity-20 tracking-wider">AVRY</h2>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-forest-light rounded-xl mb-6">
                  <Home className="w-8 h-8 text-forest-dark" />
                </div>
                <h3 className="text-2xl font-bold text-neutral-900 mb-4">Zero commissions</h3>
                <p className="text-neutral-600 leading-relaxed">
                  Become a founding rebel! Skip the legal guesswork and lock in commission-free homebuying for life.
                </p>
              </CardContent>
            </Card>

            {/* Feature 2 */}
            <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-forest-light rounded-xl mb-6">
                  <Shield className="w-8 h-8 text-forest-dark" />
                </div>
                <h3 className="text-2xl font-bold text-neutral-900 mb-4">State-compliant</h3>
                <p className="text-neutral-600 leading-relaxed">
                  Skip the legal guesswork – Avry ensures every line and term is state-approved.
                </p>
              </CardContent>
            </Card>

            {/* Feature 3 */}
            <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-forest-light rounded-xl mb-6">
                  <Sparkles className="w-8 h-8 text-forest-dark" />
                </div>
                <h3 className="text-2xl font-bold text-neutral-900 mb-4">AI guidance</h3>
                <p className="text-neutral-600 leading-relaxed">
                  It's like having a real estate pro double checking every move you make.
                </p>
              </CardContent>
            </Card>

            {/* Feature 4 */}
            <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-forest-light rounded-xl mb-6">
                  <DollarSign className="w-8 h-8 text-forest-dark" />
                </div>
                <h3 className="text-2xl font-bold text-neutral-900 mb-4">Get cash back</h3>
                <p className="text-neutral-600 leading-relaxed">
                  Trade commissions for savings - Avry automatically requests a legal seller credit for you.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-32 px-6 bg-neutral-50">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-16">
            {/* Stat 1 */}
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-neutral-900">
                72% of first-time buyers feel overwhelmed.
              </h2>
              <p className="text-2xl md:text-3xl font-semibold text-forest-dark">
                Avry brings clarity.
              </p>
            </div>

            {/* Stat 2 */}
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-neutral-900">
                68% pay unnecessary fees.
              </h2>
              <p className="text-2xl md:text-3xl font-semibold text-forest-medium">
                Avry eliminates them.
              </p>
            </div>

            {/* Stat 3 */}
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-neutral-900">
                1 in 3 offers are rejected due to form errors.
              </h2>
              <p className="text-2xl md:text-3xl font-semibold text-forest-dark">
                Avry prevents them.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-white border-t border-neutral-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-forest-dark rounded-sm"></div>
              <div className="w-3 h-3 bg-forest-dark rounded-full"></div>
              <div className="w-3 h-3 bg-forest-dark" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}></div>
            </div>
            <p className="text-neutral-500 text-sm">
              © 2026 Avry Technologies
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;