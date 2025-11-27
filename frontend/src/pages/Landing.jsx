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
    <div className="min-h-screen bg-avry-white">
      {/* Header */}
      <header className="py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-avry-charcoal rounded-sm"></div>
            <div className="w-3 h-3 bg-avry-charcoal rounded-full"></div>
            <div className="w-3 h-3 bg-avry-charcoal" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}></div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-avry-charcoal mb-8 leading-tight">
            Say goodbye to wasteful fees. Say hello to the future of homebuying.
          </h1>
          <p className="text-xl md:text-2xl text-avry-slate mb-16 max-w-3xl mx-auto leading-relaxed">
            Avry is your AI guide to making state-compliant, commission-free offers on homes and apartments.
          </p>
          
          <form onSubmit={handleEmailSubmit} className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto items-center justify-center mb-4">
            <div className="flex-1 w-full sm:w-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError('');
                }}
                className="h-14 px-6 text-lg bg-avry-white border-2 border-avry-slate focus:border-avry-teal transition-colors"
              />
              {emailError && <p className="text-red-500 text-sm mt-2 text-left">{emailError}</p>}
            </div>
            <Button 
              type="submit"
              className="h-14 px-8 text-lg bg-avry-teal hover:bg-opacity-90 text-avry-white transition-all duration-300 transform hover:scale-105 whitespace-nowrap"
            >
              Join the waitlist
            </Button>
          </form>
          <p className="text-base text-avry-charcoal font-medium mb-2">Become a Founding Rebel. Earn zero commission offers for life.</p>
          <p className="text-sm text-avry-slate">No spam. Early access only.</p>
        </div>
      </section>

      {/* Video Placeholder Section - DO NOT TOUCH */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="relative bg-neutral-200 rounded-2xl overflow-hidden aspect-video group cursor-pointer hover:shadow-2xl transition-shadow duration-500">
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-neutral-100 to-neutral-300">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-avry-white rounded-full shadow-xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Play className="w-10 h-10 text-avry-teal ml-1" fill="currentColor" />
                </div>
                <h2 className="text-8xl md:text-9xl font-bold text-white opacity-20 tracking-wider">AVRY</h2>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 px-6 bg-avry-offwhite">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Feature 1 */}
            <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer bg-avry-white">
              <CardContent className="p-10 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-avry-mint rounded-xl mb-8">
                  <Home className="w-10 h-10 text-avry-teal" />
                </div>
                <h3 className="text-2xl font-bold text-avry-charcoal mb-6">Zero commissions</h3>
                <p className="text-avry-slate leading-relaxed text-lg">
                  Lock in commission-free homebuying for life.
                </p>
              </CardContent>
            </Card>

            {/* Feature 2 */}
            <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer bg-avry-white">
              <CardContent className="p-10 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-avry-mint rounded-xl mb-8">
                  <Shield className="w-10 h-10 text-avry-teal" />
                </div>
                <h3 className="text-2xl font-bold text-avry-charcoal mb-6">State-compliant</h3>
                <p className="text-avry-slate leading-relaxed text-lg">
                  Every offer is legally correct and state-approved.
                </p>
              </CardContent>
            </Card>

            {/* Feature 3 */}
            <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer bg-avry-white">
              <CardContent className="p-10 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-avry-mint rounded-xl mb-8">
                  <Sparkles className="w-10 h-10 text-avry-teal" />
                </div>
                <h3 className="text-2xl font-bold text-avry-charcoal mb-6">AI guidance</h3>
                <p className="text-avry-slate leading-relaxed text-lg">
                  It's like having an expert watching over every step.
                </p>
              </CardContent>
            </Card>

            {/* Feature 4 */}
            <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer bg-avry-white">
              <CardContent className="p-10 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-avry-mint rounded-xl mb-8">
                  <DollarSign className="w-10 h-10 text-avry-teal" />
                </div>
                <h3 className="text-2xl font-bold text-avry-charcoal mb-6">Get cash back</h3>
                <p className="text-avry-slate leading-relaxed text-lg">
                  Avry automatically requests a legal seller credit for you.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Statistics Section - Social Proof */}
      <section className="py-32 px-6 bg-avry-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-avry-charcoal mb-20 text-center">
            Why buyers are fed up.
          </h2>
          
          <div className="space-y-20">
            {/* Stat 1 */}
            <div className="space-y-6">
              <h3 className="text-4xl md:text-5xl font-bold text-avry-charcoal leading-tight">
                <span className="text-avry-teal">72%</span> of first-time buyers feel overwhelmed.
              </h3>
              <p className="text-2xl md:text-3xl font-semibold text-avry-teal">
                Avry brings clarity.
              </p>
            </div>

            {/* Stat 2 */}
            <div className="space-y-6">
              <h3 className="text-4xl md:text-5xl font-bold text-avry-charcoal leading-tight">
                <span className="text-avry-teal">68%</span> pay unnecessary fees.
              </h3>
              <p className="text-2xl md:text-3xl font-semibold text-avry-teal">
                Avry eliminates them.
              </p>
            </div>

            {/* Stat 3 */}
            <div className="space-y-6">
              <h3 className="text-4xl md:text-5xl font-bold text-avry-charcoal leading-tight">
                <span className="text-avry-teal">1 in 3</span> offers fail due to simple errors.
              </h3>
              <p className="text-2xl md:text-3xl font-semibold text-avry-teal">
                Avry prevents them.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-32 px-6 bg-avry-offwhite">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-avry-charcoal mb-12">
            Ready to unlearn homebuying?
          </h2>
          <Button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="h-16 px-12 text-xl bg-avry-teal hover:bg-opacity-90 text-avry-white transition-all duration-300 transform hover:scale-105 mb-4"
          >
            Join the waitlist
          </Button>
          <p className="text-base text-avry-charcoal font-medium">Become a Founding Rebel. Earn zero commission offers for life.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-avry-white border-t border-avry-offwhite">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-avry-charcoal rounded-sm"></div>
              <div className="w-3 h-3 bg-avry-charcoal rounded-full"></div>
              <div className="w-3 h-3 bg-avry-charcoal" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}></div>
            </div>
            <p className="text-avry-slate text-sm">
              © 2026 Avry Technologies
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;