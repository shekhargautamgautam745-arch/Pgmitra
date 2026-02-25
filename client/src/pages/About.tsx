import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, GraduationCap, Lightbulb, Rocket, CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <Layout>
      <div className="bg-slate-50 dark:bg-slate-900 min-h-screen pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-display font-extrabold text-secondary mb-6"
            >
              The Story Behind <br/>
              <span className="text-gradient">PG Mitra</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground"
            >
              Building smart digital solutions for modern problems
            </motion.p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12 items-start">
            {/* Profile Column */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-1"
            >
              <div className="bg-white dark:bg-slate-800 p-8 rounded-[2rem] shadow-xl border border-border">
                <div className="w-32 h-32 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-6 text-4xl text-primary font-bold">
                  SG
                </div>
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-secondary">Shekhar Gautam</h2>
                  <p className="text-muted-foreground">Creator of PG Mitra</p>
                </div>
                
                <div className="space-y-4 text-sm text-muted-foreground border-t border-border pt-6">
                  <div className="flex justify-between">
                    <span className="font-semibold text-secondary">Age:</span>
                    <span>18 Years</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-secondary">Father's Name:</span>
                    <span>Mr. Sunder Lal</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-secondary">Mother's Name:</span>
                    <span>Mrs. Gajendri</span>
                  </div>
                  
                  <div className="pt-4 space-y-3 border-t border-border mt-4">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-primary" />
                      <span>Ghaziabad, UP, India</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-primary" />
                      <span>+91 9217530318</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-primary" />
                      <a href="mailto:shekhargautamgautam745@gmail.com" className="truncate hover:text-primary transition-colors">
                        shekhargautamgautam745@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Content Column */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-2 space-y-8"
            >
              {/* Education */}
              <div className="bg-white dark:bg-slate-800 p-8 rounded-[2rem] shadow-sm border border-border">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-secondary">Education</h3>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  I am currently pursuing a <strong>Bachelor of Science (B.Sc.) in Mathematics</strong> from M.M.H. College. 
                  Mathematics has helped me develop logical thinking and problem-solving skills, which I apply in building innovative digital projects.
                </p>
              </div>

              {/* About PG Mitra */}
              <div className="bg-white dark:bg-slate-800 p-8 rounded-[2rem] shadow-sm border border-border">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center">
                    <Lightbulb className="w-6 h-6 text-orange-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-secondary">About PG Mitra</h3>
                </div>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  <strong>PG Mitra</strong> is a smart and helpful digital platform created to assist users with modern solutions.
                </p>
                <div className="mb-4 font-semibold text-secondary">The goal of this project is to provide:</div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    "Easy-to-use interface",
                    "Smart AI-based support",
                    "Helpful tools for users",
                    "Mobile-friendly design"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl">
                      <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" />
                      <span className="font-medium text-secondary">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Vision */}
              <div className="bg-gradient-to-br from-primary/10 to-transparent p-8 rounded-[2rem] border border-primary/20">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-lg">
                    <Rocket className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-secondary">My Vision</h3>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  My aim is to use technology and AI to create impactful solutions that help people in their daily lives. 
                  I am passionate about learning new technologies, improving my skills, and building innovative projects like PG Mitra.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
}