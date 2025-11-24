import { motion } from 'framer-motion';
import { Sparkles, Zap, Target, ArrowRight, Moon, Sun } from 'lucide-react';
import GradientBlob from './GradientBlob';
import MagneticButton from './MagneticButton';

interface HomePageProps {
  onStart: () => void;
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}

export default function HomePage({ onStart, darkMode, setDarkMode }: HomePageProps) {
  return (
    <div className={`min-h-screen relative overflow-hidden ${
      darkMode
        ? 'bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900'
        : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'
    }`}>
      <GradientBlob />

      <motion.button
        onClick={() => setDarkMode(!darkMode)}
        className={`fixed top-8 right-8 z-50 p-4 rounded-full ${
          darkMode ? 'bg-white/10' : 'bg-black/5'
        } backdrop-blur-xl border ${
          darkMode ? 'border-white/20' : 'border-black/10'
        } hover:scale-110 transition-transform duration-300`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        {darkMode ? (
          <Sun className="w-6 h-6 text-yellow-300" />
        ) : (
          <Moon className="w-6 h-6 text-slate-700" />
        )}
      </motion.button>

      <div className="relative z-10 container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-block mb-6"
          >
            <div className={`px-6 py-2 rounded-full ${
              darkMode
                ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-400/30'
                : 'bg-gradient-to-r from-purple-100 to-pink-100 border border-purple-200'
            } backdrop-blur-sm`}>
              <span className={`text-sm font-semibold ${
                darkMode ? 'text-purple-300' : 'text-purple-700'
              } flex items-center gap-2`}>
                <Sparkles className="w-4 h-4" />
                AI-Powered Resume Enhancement
              </span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className={`text-7xl md:text-8xl font-bold mb-6 ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            Tailored Resumes.
            <br />
            <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 bg-clip-text text-transparent">
              Smarter Futures.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className={`text-xl md:text-2xl mb-12 ${
              darkMode ? 'text-slate-300' : 'text-slate-600'
            } max-w-3xl mx-auto leading-relaxed`}
          >
            Transform your resume into an ATS-optimized masterpiece that lands interviews.
            Powered by cutting-edge AI to make every word count.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <MagneticButton onClick={onStart} darkMode={darkMode}>
              Start Enhancing Resume
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </MagneticButton>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-32 grid md:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {[
            {
              icon: Target,
              title: 'ATS Optimized',
              description: 'Beat applicant tracking systems with keyword-rich content',
              gradient: 'from-purple-500 to-pink-500',
            },
            {
              icon: Zap,
              title: 'Instant Results',
              description: 'Get your enhanced resume in seconds, not hours',
              gradient: 'from-cyan-500 to-blue-500',
            },
            {
              icon: Sparkles,
              title: 'AI-Powered',
              description: 'Advanced algorithms craft compelling, professional content',
              gradient: 'from-pink-500 to-orange-500',
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 + index * 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`relative group ${
                darkMode
                  ? 'bg-white/5 border-white/10'
                  : 'bg-white/60 border-white/60'
              } backdrop-blur-xl rounded-3xl p-8 border hover:shadow-2xl transition-all duration-300`}
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} p-0.5 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <div className={`w-full h-full ${
                  darkMode ? 'bg-slate-900' : 'bg-white'
                } rounded-2xl flex items-center justify-center`}>
                  <feature.icon className={`w-8 h-8 bg-gradient-to-br ${feature.gradient} bg-clip-text text-transparent`} />
                </div>
              </div>
              <h3 className={`text-2xl font-bold mb-3 ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                {feature.title}
              </h3>
              <p className={darkMode ? 'text-slate-300' : 'text-slate-600'}>
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="mt-32 max-w-4xl mx-auto"
        >
          <div className={`relative ${
            darkMode
              ? 'bg-gradient-to-br from-purple-900/40 to-pink-900/40 border-purple-400/30'
              : 'bg-gradient-to-br from-purple-100/80 to-pink-100/80 border-purple-200'
          } backdrop-blur-xl rounded-3xl p-12 border overflow-hidden`}>
            <motion.div
              animate={{
                rotate: [0, 360],
                scale: [1, 1.2, 1]
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute -top-20 -right-20 w-64 h-64 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"
            />

            <div className="relative z-10 text-center">
              <h2 className={`text-4xl font-bold mb-4 ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                See the Magic in Action
              </h2>
              <p className={`text-lg mb-8 ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}>
                Watch as ordinary resume text transforms into compelling, professional content
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div className={`${
                  darkMode ? 'bg-red-900/20 border-red-400/30' : 'bg-red-50 border-red-200'
                } rounded-2xl p-6 border text-left`}>
                  <div className="text-xs font-semibold text-red-500 mb-3 uppercase tracking-wider">Before</div>
                  <p className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-700'} line-through opacity-70`}>
                    "Did stuff with computers and helped the team"
                  </p>
                </div>

                <div className={`${
                  darkMode ? 'bg-green-900/20 border-green-400/30' : 'bg-green-50 border-green-200'
                } rounded-2xl p-6 border text-left`}>
                  <div className="text-xs font-semibold text-green-500 mb-3 uppercase tracking-wider">After</div>
                  <p className={`text-sm font-medium ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                    "Architected scalable solutions and led cross-functional teams to deliver 40% efficiency gains"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
