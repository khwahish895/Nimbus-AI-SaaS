import Navbar from '../components/Navbar';
import { useAuth } from '../contexts/AuthContext';
import { Check, Zap, Rocket, Shield, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import { APP_CONFIG } from '../constants';

export default function Pricing() {
  const { user, profile } = useAuth();

  const handleSubscribe = async (tier: string) => {
    if (!user) {
        // Sign in first
        return;
    }

    try {
        const response = await fetch('/api/create-checkout-session', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                priceId: tier === 'pro' ? 'price_pro_subscription' : 'price_basic_subscription', // Placeholder
                userId: user.uid,
                userEmail: user.email
            })
        });
        const data = await response.json();
        if (data.url) window.location.href = data.url;
    } catch (err) {
        console.error(err);
        alert("Payment integration is currently in sandbox mode.");
    }
  };

  const tiers = [
    {
      id: 'free',
      name: 'Starter',
      price: '0',
      description: 'Perfect for exploring AI capabilities.',
      features: [
        '10 Credits / mo',
        'Standard generation speed',
        'Basic tool access',
        'History log (24h)',
      ],
      cta: 'Current Plan',
      popular: false,
      icon: Zap
    },
    {
      id: 'pro',
      name: 'Professional',
      price: APP_CONFIG.PRO_PLAN_PRICE.toString(),
      description: 'Unlock full creative potential.',
      features: [
        '1000 Credits / mo',
        'Priority generation speed',
        'All AI tools unlocked',
        'Unlimited history',
        'Export to PDF/DOCX',
        'API Access (Beta)',
      ],
      cta: 'Upgrade to Pro',
      popular: true,
      icon: Rocket
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white selection:bg-blue-500/30">
      <Navbar />
      
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">Simple, fair <span className="italic text-zinc-500">pricing.</span></h1>
            <p className="text-zinc-500 max-w-xl mx-auto text-lg leading-relaxed">
              No hidden fees. No complicated tiers. Choose the plan that fits your growth and start building today.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {tiers.map((tier) => (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "relative p-8 rounded-[32px] border transition-all flex flex-col",
                  tier.popular 
                    ? "bg-zinc-900 border-blue-500/50 shadow-2xl shadow-blue-500/10 scale-105 z-10" 
                    : "bg-zinc-950 border-zinc-800"
                )}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
                    Most Popular
                  </div>
                )}

                <div className="flex items-center gap-4 mb-6">
                   <div className={cn("p-3 rounded-2xl bg-zinc-950 border border-zinc-800", tier.popular ? "text-blue-400" : "text-zinc-500")}>
                      <tier.icon className="w-6 h-6" />
                   </div>
                   <div>
                      <h3 className="text-xl font-bold">{tier.name}</h3>
                      <p className="text-sm text-zinc-500">{tier.description}</p>
                   </div>
                </div>

                <div className="mb-8 flex items-baseline gap-1">
                   <span className="text-4xl font-bold tracking-tighter">${tier.price}</span>
                   <span className="text-zinc-500 font-medium">/month</span>
                </div>

                <div className="space-y-4 mb-10 flex-1">
                   {tier.features.map(feature => (
                     <div key={feature} className="flex items-start gap-3">
                        <div className="mt-1 p-0.5 bg-zinc-900 border border-zinc-800 rounded">
                           <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-sm text-zinc-400">{feature}</span>
                     </div>
                   ))}
                </div>

                <button
                  onClick={() => handleSubscribe(tier.id)}
                  disabled={profile?.plan === tier.id}
                  className={cn(
                    "w-full py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2",
                    tier.popular 
                        ? "bg-white text-black hover:bg-zinc-200" 
                        : "bg-zinc-900 text-white border border-zinc-800 hover:bg-zinc-800",
                    profile?.plan === tier.id && "opacity-50 cursor-not-allowed border-zinc-700 bg-transparent text-zinc-500"
                  )}
                >
                  {profile?.plan === tier.id ? 'Active' : tier.cta}
                  {profile?.plan !== tier.id && <ArrowRight className="w-4 h-4" />}
                </button>
              </motion.div>
            ))}
          </div>

          <div className="mt-20 max-w-2xl mx-auto p-8 rounded-3xl bg-zinc-950 border border-zinc-900 flex flex-col md:flex-row items-center gap-8">
             <div className="p-4 bg-zinc-900 rounded-2xl border border-zinc-800">
                <Shield className="w-8 h-8 text-blue-500" />
             </div>
             <div>
                <h4 className="text-lg font-bold mb-1">Enterprise Security</h4>
                <p className="text-zinc-500 text-sm">Need a custom plan for your team? Contact us for multi-seat licenses and white-label options.</p>
             </div>
             <button className="whitespace-nowrap underline text-zinc-400 hover:text-white font-medium">Get in touch →</button>
          </div>
        </div>
      </section>
    </div>
  );
}
