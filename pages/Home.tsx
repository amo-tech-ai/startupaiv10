import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';

export const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900">
      <header className="px-6 py-6 flex justify-between items-center border-b border-stone-200">
        <h1 className="text-xl font-serif font-bold">StartupAI</h1>
        <nav className="hidden md:flex gap-6 text-sm font-medium text-stone-600">
          <a href="#" className="hover:text-stone-900">How It Works</a>
          <a href="#" className="hover:text-stone-900">Features</a>
          <a href="#" className="hover:text-stone-900">Pricing</a>
        </nav>
        <div className="flex gap-3">
          <Button variant="ghost" size="sm" onClick={() => navigate('/app/dashboard')}>Log In</Button>
          <Button size="sm" onClick={() => navigate('/app/wizard')}>Start Your Startup</Button>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="px-6 py-24 md:py-32 max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-serif font-medium tracking-tight leading-tight mb-6">
            From idea to investor-ready <br className="hidden md:block"/> in hours, not months.
          </h2>
          <p className="text-lg md:text-xl text-stone-500 max-w-2xl mx-auto mb-10 font-light">
            AI guides your strategy, execution, and daily priorities. Replace confusion with a clear, structured operating system.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" onClick={() => navigate('/app/wizard')}>Start Your Startup</Button>
            <Button variant="outline" size="lg">Watch Demo</Button>
          </div>
        </section>

        {/* How It Works */}
        <section className="px-6 py-20 bg-white border-t border-stone-200">
          <div className="max-w-5xl mx-auto">
             <div className="grid md:grid-cols-3 gap-12">
               <div className="space-y-4">
                 <div className="text-stone-300 text-6xl font-serif">1</div>
                 <h3 className="text-xl font-semibold">Answer Simple Questions</h3>
                 <p className="text-stone-500">Our wizard extracts your core idea, market context, and unfair advantages efficiently.</p>
               </div>
               <div className="space-y-4">
                 <div className="text-stone-300 text-6xl font-serif">2</div>
                 <h3 className="text-xl font-semibold">AI Builds The Plan</h3>
                 <p className="text-stone-500">We generate a locked strategy, lean canvas, and pitch deck structure automatically.</p>
               </div>
               <div className="space-y-4">
                 <div className="text-stone-300 text-6xl font-serif">3</div>
                 <h3 className="text-xl font-semibold">Execute Daily</h3>
                 <p className="text-stone-500">Log in to a dashboard that tells you exactly what to do next to reach funding.</p>
               </div>
             </div>
          </div>
        </section>
      </main>
      
      <footer className="px-6 py-12 border-t border-stone-200 text-center text-sm text-stone-400">
        &copy; {new Date().getFullYear()} StartupAI. All rights reserved.
      </footer>
    </div>
  );
};