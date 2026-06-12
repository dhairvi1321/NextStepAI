import React from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Compass, Rocket, Map, Target, TrendingUp, CheckCircle, ChevronRight, Zap } from "lucide-react";
import { motion, type Variants } from "framer-motion";

export default function Home() {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background pt-24 pb-32 lg:pt-36 lg:pb-40">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:bg-grid-slate-700/25 dark:[mask-image:linear-gradient(0deg,rgba(255,255,255,0.1),rgba(255,255,255,0.5))] -z-10" />
        <div className="container px-4 md:px-6 relative z-10 mx-auto">
          <motion.div 
            className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary/10 text-primary hover:bg-primary/20">
              <Zap className="w-3 h-3 mr-1" />
              Introducing CareerPilot AI v1.0
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground">
              Navigate your career with <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">precision</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Stop guessing your next career move. Get data-driven roadmaps, personalized project recommendations, and intelligent coaching tailored to your ambitions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button asChild size="lg" className="h-12 px-8 text-base">
                <Link href="/chat">
                  Start Coaching Session
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-12 px-8 text-base">
                <Link href="/roadmap">
                  Build Your Roadmap
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-muted/50 border-y">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Everything you need to accelerate your growth</h2>
            <p className="text-muted-foreground text-lg">We provide the tools, you provide the ambition. Explore our comprehensive suite of career acceleration features.</p>
          </div>
          
          <motion.div 
            className="grid gap-8 md:grid-cols-3"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div variants={item} className="flex flex-col p-8 rounded-2xl bg-card border shadow-sm hover:shadow-md transition-all">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                <Rocket className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">AI Career Coach</h3>
              <p className="text-muted-foreground flex-1">
                Have a challenging interview coming up? Want to negotiate your salary? Chat with our AI coach to prepare, strategize, and execute with confidence.
              </p>
              <div className="mt-6">
                <Link href="/chat" className="text-primary font-medium hover:underline inline-flex items-center">
                  Try the coach <ChevronRight className="ml-1 w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            <motion.div variants={item} className="flex flex-col p-8 rounded-2xl bg-card border shadow-sm hover:shadow-md transition-all">
              <div className="h-12 w-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-6">
                <Map className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Dynamic Roadmaps</h3>
              <p className="text-muted-foreground flex-1">
                Input your dream role and get a step-by-step roadmap. We break down complex career transitions into achievable, manageable milestones.
              </p>
              <div className="mt-6">
                <Link href="/roadmap" className="text-primary font-medium hover:underline inline-flex items-center">
                  Generate roadmap <ChevronRight className="ml-1 w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            <motion.div variants={item} className="flex flex-col p-8 rounded-2xl bg-card border shadow-sm hover:shadow-md transition-all">
              <div className="h-12 w-12 rounded-lg bg-indigo-500/10 flex items-center justify-center mb-6">
                <Target className="h-6 w-6 text-indigo-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Targeted Projects</h3>
              <p className="text-muted-foreground flex-1">
                Stop doing generic tutorials. Discover portfolio-ready project ideas matched to your skill level and desired tech stack.
              </p>
              <div className="mt-6">
                <Link href="/projects" className="text-primary font-medium hover:underline inline-flex items-center">
                  Browse projects <ChevronRight className="ml-1 w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-background">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">Built for the modern tech professional</h2>
              <ul className="space-y-6">
                {[
                  { icon: TrendingUp, title: "Data-driven insights", desc: "Our models analyze thousands of career paths to find the optimal route for your specific goals." },
                  { icon: CheckCircle, title: "Actionable advice", desc: "No fluff. Just concrete steps, recommended resources, and practical strategies you can implement today." },
                  { icon: Compass, title: "Continuous guidance", desc: "As the industry shifts, your roadmap adapts. Stay ahead of trends and in demand." }
                ].map((benefit, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="mt-1 bg-primary/10 p-2 rounded-full h-fit">
                      <benefit.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold">{benefit.title}</h4>
                      <p className="text-muted-foreground mt-1">{benefit.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div 
              className="relative rounded-2xl border bg-card p-2 shadow-xl overflow-hidden"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent z-0" />
              <div className="relative z-10 flex flex-col gap-4 p-6">
                <div className="flex items-center gap-3 border-b pb-4">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Compass className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold">CareerPilot AI</div>
                    <div className="text-xs text-muted-foreground">Always active</div>
                  </div>
                </div>
                <div className="space-y-4 pt-2">
                  <div className="bg-muted p-4 rounded-lg rounded-tl-none w-[85%] text-sm">
                    How do I transition from Frontend to Full Stack developer?
                  </div>
                  <div className="bg-primary p-4 rounded-lg rounded-tr-none w-[85%] text-primary-foreground text-sm self-end ml-auto">
                    A great transition plan involves leveraging your existing frontend skills while expanding into the backend. I recommend starting with Node.js and Express since you already know JavaScript. Would you like me to generate a 3-month roadmap for this?
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImEiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTTAgNDBoNDBWMEgweiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0wIDEwaDQwdjFINHptMCAyMGg0MHYxSDB6TTEwIDB2NDBoMXYtNDB6bTIwIDB2NDBoMXYtNDB6IiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjYSkiLz48L3N2Zz4=')] opacity-20"></div>
        <div className="container px-4 md:px-6 relative z-10 mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-6">Ready to accelerate your career?</h2>
          <p className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Join thousands of professionals using CareerPilot AI to plan their next big move, ace interviews, and build standout portfolios.
          </p>
          <Button asChild size="lg" variant="secondary" className="h-14 px-8 text-lg font-semibold shadow-lg">
            <Link href="/chat">
              Get Started for Free
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
