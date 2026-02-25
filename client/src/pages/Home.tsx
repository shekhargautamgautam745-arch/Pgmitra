import { Layout } from "@/components/Layout";
import { Link } from "wouter";
import { Search, MapPin, Shield, Star, Heart } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 lg:pt-36 lg:pb-40 overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 bg-slate-50 dark:bg-slate-900 -z-20" />
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
                <Star className="w-4 h-4 fill-current" />
                #1 PG Finder Platform
              </div>
              <h1 className="text-5xl lg:text-7xl font-display font-extrabold text-secondary leading-[1.1] mb-6">
                Find Your Perfect <br/>
                <span className="text-gradient">Home Away</span> From Home
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
                Discover safe, comfortable, and verified paying guest accommodations tailored to your lifestyle. Join a community you can trust.
              </p>

              {/* Quick Search Box */}
              <div className="glass-panel p-2 rounded-2xl flex flex-col sm:flex-row gap-2 max-w-xl">
                <div className="flex-1 relative flex items-center">
                  <MapPin className="absolute left-4 w-5 h-5 text-muted-foreground" />
                  <input 
                    type="text" 
                    placeholder="Search by city or area..." 
                    className="w-full pl-12 pr-4 py-4 rounded-xl bg-transparent border-none focus:ring-0 text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                <Link 
                  href="/properties" 
                  className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-primary/25 flex items-center justify-center gap-2 hover:-translate-y-0.5"
                >
                  <Search className="w-5 h-5" />
                  Search
                </Link>
              </div>
              
              <div className="mt-8 flex items-center gap-6 text-sm font-medium text-muted-foreground">
                <div className="flex items-center gap-2"><Shield className="w-5 h-5 text-green-500" /> Verified Listings</div>
                <div className="flex items-center gap-2"><Heart className="w-5 h-5 text-red-500" /> 10k+ Happy Users</div>
              </div>
            </motion.div>

            {/* Hero Image */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative lg:h-[600px] flex items-center justify-center"
            >
              {/* hero page modern living space */}
              <img 
                src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1200" 
                alt="Modern PG Room" 
                className="rounded-[2rem] object-cover w-full h-[400px] lg:h-full shadow-2xl"
              />
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 glass-panel p-4 rounded-2xl flex items-center gap-4 animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white">
                  <Star className="w-6 h-6 fill-current" />
                </div>
                <div>
                  <p className="text-sm font-bold text-secondary">Top Rated</p>
                  <p className="text-xs text-muted-foreground">Properties added daily</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-display font-bold text-secondary mb-4">Why Choose PGPal?</h2>
            <p className="text-muted-foreground">We take the stress out of finding accommodation so you can focus on what matters most.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Verified Properties", desc: "Every listing is manually verified by our team to ensure safety and quality.", icon: Shield },
              { title: "Zero Brokerage", desc: "Connect directly with owners. No hidden fees or middleman charges ever.", icon: IndianRupee },
              { title: "Smart Matching", desc: "Find roommates and spaces that match your lifestyle and preferences.", icon: Users },
            ].map((feature, i) => (
              <div key={i} className="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-3xl border border-border hover-elevate text-center">
                <div className="w-16 h-16 mx-auto bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-secondary mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
