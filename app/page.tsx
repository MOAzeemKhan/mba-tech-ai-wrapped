'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, ChevronDown, Music, Users, Calendar, Heart, TrendingUp, Award, Sparkles } from 'lucide-react';
import { wrappedData } from '../data/wrappedData';

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);
  const [currentSection, setCurrentSection] = useState(0);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [selectedPerson, setSelectedPerson] = useState<string | null>(null);
  const [showScrollHint, setShowScrollHint] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShowScrollHint(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <main className={`min-h-screen ${darkMode ? 'bg-black text-white' : 'bg-white text-black'} transition-colors duration-300`}>
      {/* Dark Mode Toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="fixed top-6 right-6 z-50 p-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg"
      >
        {darkMode ? <Sun size={24} /> : <Moon size={24} />}
      </button>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-4 relative">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center"
        >
          <motion.h1
            className="text-6xl md:text-8xl font-bold mb-4 gradient-text"
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            MBA TECH AI
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-2xl md:text-4xl mb-2 text-gray-300"
          >
            5 YEARS WRAPPED
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-lg md:text-xl text-gray-400 mb-8"
          >
            {wrappedData.groupInfo.college} | {wrappedData.groupInfo.batch}
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="text-sm md:text-base text-gray-500 italic"
          >
            "{wrappedData.groupInfo.tagline}"
          </motion.div>
        </motion.div>

        {/* Scroll Hint */}
        <AnimatePresence>
          {showScrollHint && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute bottom-10 flex flex-col items-center gap-2"
            >
              <p className="text-sm text-gray-400">Scroll to begin the journey</p>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ChevronDown size={32} className="text-gray-400" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* The Numbers Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl w-full"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-12 text-center">
            <span className="gradient-text">The Numbers That Define Us</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="card-hover p-8 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-white/10"
            >
              <div className="text-5xl font-bold mb-2 text-blue-400">
                {wrappedData.overallStats.totalMessages.toLocaleString()}
              </div>
              <div className="text-xl text-gray-300">Total Messages</div>
              <div className="text-sm text-gray-500 mt-2">94,025 moments shared</div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="card-hover p-8 rounded-2xl bg-gradient-to-br from-pink-500/20 to-red-500/20 backdrop-blur-sm border border-white/10"
            >
              <div className="text-5xl font-bold mb-2 text-pink-400">
                {wrappedData.groupInfo.totalMembers}
              </div>
              <div className="text-xl text-gray-300">Active Legends</div>
              <div className="text-sm text-gray-500 mt-2">The pioneers</div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="card-hover p-8 rounded-2xl bg-gradient-to-br from-green-500/20 to-teal-500/20 backdrop-blur-sm border border-white/10"
            >
              <div className="text-5xl font-bold mb-2 text-green-400">5</div>
              <div className="text-xl text-gray-300">Years Together</div>
              <div className="text-sm text-gray-500 mt-2">2021 - 2026</div>
            </motion.div>
          </div>

          {/* Top Emojis */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h3 className="text-3xl font-bold mb-6 text-center">Our Favorite Emojis</h3>
            <div className="flex flex-wrap justify-center gap-6">
              {wrappedData.overallStats.topEmojis.map((emoji, idx) => (
                <motion.div
                  key={idx}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex flex-col items-center p-4"
                >
                  <div className="text-5xl mb-2">{emoji.emoji}</div>
                  <div className="text-2xl font-bold text-gray-300">{emoji.count}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Top Words */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold mb-6 text-center">Words That Defined Us</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {wrappedData.overallStats.topWords.map((word, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-500/30 to-pink-500/30 border border-white/20"
                >
                  <span className="text-lg font-semibold">{word.word}</span>
                  <span className="text-sm text-gray-400 ml-2">({word.count})</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Hall of Fame */}
      <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-6xl w-full"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 text-center">
            <span className="gradient-text">👑 Hall of Fame 👑</span>
          </h2>
          <p className="text-xl text-gray-400 mb-12 text-center">The Top 5 Legends</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {wrappedData.topMembers.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.05, rotate: idx === 0 ? 2 : 0 }}
                className={`card-hover p-6 rounded-2xl backdrop-blur-sm border border-white/10 ${
                  idx === 0
                    ? 'bg-gradient-to-br from-yellow-500/30 to-orange-500/30 col-span-1 md:col-span-2 lg:col-span-3'
                    : 'bg-gradient-to-br from-blue-500/20 to-purple-500/20'
                }`}
              >
                {idx === 0 && (
                  <div className="text-6xl text-center mb-4">👑</div>
                )}
                <div className="text-center mb-4">
                  <h3 className="text-2xl font-bold mb-2">{member.name}</h3>
                  <p className="text-lg text-gray-300 italic">{member.title}</p>
                </div>
                <div className="text-center mb-4">
                  <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
                    {member.messages.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-400">messages ({member.percentage}% of total)</div>
                </div>
                <div className="border-t border-white/20 pt-4 mt-4">
                  <p className="text-center text-lg mb-2">
                    <span className="font-semibold">{member.character}</span>
                  </p>
                  <p className="text-center text-sm text-gray-400 mb-3">from {member.movie}</p>
                  <p className="text-center text-sm text-gray-300 italic mb-3">"{member.vibe}"</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {member.traits.map((trait, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs rounded-full bg-white/10 border border-white/20"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Year-by-Year Journey */}
      <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-6xl w-full"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-12 text-center">
            <span className="gradient-text">The Journey, Year by Year</span>
          </h2>

          <div className="space-y-16">
            {wrappedData.years.map((year, idx) => (
              <motion.div
                key={year.year}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className={`p-8 rounded-3xl bg-gradient-to-br ${year.color} backdrop-blur-sm border border-white/10`}>
                  {/* Year Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-5xl font-bold mb-2">{year.year}</h3>
                      <p className="text-2xl font-semibold">{year.title}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-4xl font-bold">{year.messages.toLocaleString()}</div>
                      <div className="text-sm text-gray-300">messages</div>
                    </div>
                  </div>

                  {/* Subtitle & Vibe */}
                  <p className="text-lg text-gray-200 mb-2 italic">"{year.subtitle}"</p>
                  <p className="text-xl mb-6">{year.vibe}</p>

                  {/* Highlights */}
                  <div className="mb-6">
                    <h4 className="text-xl font-semibold mb-3">Highlights:</h4>
                    <ul className="space-y-2">
                      {year.highlights.map((highlight, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-start gap-3"
                        >
                          <span className="text-2xl">✨</span>
                          <span className="text-gray-200">{highlight}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Quote */}
                  <div className="border-l-4 border-white/50 pl-4 py-2 bg-black/20 rounded-r-lg">
                    <p className="text-lg italic mb-1">"{year.quote.text}"</p>
                    <p className="text-sm text-gray-400">- {year.quote.author}</p>
                  </div>

                  {/* Stats */}
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                    {Object.entries(year.stats).map(([key, value], i) => (
                      <div key={i} className="bg-black/30 rounded-lg p-3">
                        <div className="text-sm text-gray-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}</div>
                        <div className="text-lg font-semibold">{value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Special Moments */}
      <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-6xl w-full"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-12 text-center">
            <span className="gradient-text">Special Moments</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Birthdays */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="card-hover p-8 rounded-2xl bg-gradient-to-br from-pink-500/20 to-rose-500/20 backdrop-blur-sm border border-white/10"
            >
              <div className="text-5xl mb-4 text-center">🎂</div>
              <h3 className="text-3xl font-bold mb-4 text-center">Birthday Spam Culture</h3>
              <div className="text-center mb-4">
                <div className="text-4xl font-bold text-pink-400">{wrappedData.specialMoments.birthdays.total}</div>
                <div className="text-sm text-gray-400">birthday messages</div>
              </div>
              <p className="text-gray-300 text-center mb-4">
                Average {wrappedData.specialMoments.birthdays.avgPerBirthday} messages per birthday
              </p>
              <div className="bg-black/30 rounded-lg p-4 text-center italic text-gray-300">
                "{wrappedData.specialMoments.birthdays.tradition}"
              </div>
            </motion.div>

            {/* Drama */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="card-hover p-8 rounded-2xl bg-gradient-to-br from-red-500/20 to-orange-500/20 backdrop-blur-sm border border-white/10"
            >
              <div className="text-5xl mb-4 text-center">⚔️</div>
              <h3 className="text-3xl font-bold mb-4 text-center">Drama Archives</h3>
              <div className="text-center mb-4">
                <div className="text-4xl font-bold text-red-400">{wrappedData.specialMoments.drama.total}</div>
                <div className="text-sm text-gray-400">heated moments</div>
              </div>
              <div className="bg-black/30 rounded-lg p-4 mb-4">
                <p className="font-semibold mb-2">{wrappedData.specialMoments.drama.legendary[0].name}</p>
                <p className="text-sm text-gray-400 mb-2">{wrappedData.specialMoments.drama.legendary[0].date}</p>
                <p className="text-sm text-gray-300 italic mb-2">Movie: {wrappedData.specialMoments.drama.legendary[0].reference}</p>
                <p className="text-sm text-gray-300">{wrappedData.specialMoments.drama.legendary[0].description}</p>
              </div>
              <p className="text-center text-sm text-gray-400 italic">
                {wrappedData.specialMoments.drama.legendary[0].resolution}
              </p>
            </motion.div>

            {/* Exam Panic */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="card-hover p-8 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-sm border border-white/10"
            >
              <div className="text-5xl mb-4 text-center">📚</div>
              <h3 className="text-3xl font-bold mb-4 text-center">Exam Season Starter Pack</h3>
              <div className="text-center mb-4">
                <div className="text-4xl font-bold text-blue-400">{wrappedData.specialMoments.examPanic.total}</div>
                <div className="text-sm text-gray-400">panic messages</div>
              </div>
              <div className="bg-black/30 rounded-lg p-4">
                <p className="font-semibold mb-2">The Cycle:</p>
                <ul className="space-y-1 text-sm">
                  {wrappedData.specialMoments.examPanic.cycle.map((phase, i) => (
                    <li key={i} className="text-gray-300">• {phase}</li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Placements */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="card-hover p-8 rounded-2xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-sm border border-white/10"
            >
              <div className="text-5xl mb-4 text-center">🎉</div>
              <h3 className="text-3xl font-bold mb-4 text-center">Celebration Moments</h3>
              <div className="text-center mb-4">
                <div className="text-4xl font-bold text-green-400">{wrappedData.specialMoments.placements.total}</div>
                <div className="text-sm text-gray-400">celebrations</div>
              </div>
              <div className="bg-black/30 rounded-lg p-4 text-center">
                <p className="text-sm text-gray-300 italic">
                  {wrappedData.specialMoments.placements.pattern}
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Playlist Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-6xl w-full"
        >
          <div className="text-center mb-12">
            <Music className="inline-block mb-4" size={48} />
            <h2 className="text-4xl md:text-6xl font-bold mb-4">
              <span className="gradient-text">If Our Group Was a Playlist</span>
            </h2>
            <p className="text-xl text-gray-400">10 tracks that tell our story</p>
          </div>

          <div className="space-y-4">
            {wrappedData.playlist.map((track, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.02, x: 10 }}
                className="card-hover p-6 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-white/10 flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="text-2xl font-bold text-gray-500">
                    {(idx + 1).toString().padStart(2, '0')}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{track.track}</h3>
                    <p className="text-sm text-gray-400">{track.vibe}</p>
                  </div>
                </div>
                <div className="text-sm text-gray-500">{track.year}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* All Characters */}
      <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-6xl w-full"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 text-center">
            <span className="gradient-text">🎬 Movie Character Assignments 🎬</span>
          </h2>
          <p className="text-xl text-gray-400 mb-12 text-center">
            Based on your chat personalities
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wrappedData.allCharacters.map((person, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (idx % 9) * 0.05 }}
                whileHover={{ scale: 1.05 }}
                className="card-hover p-6 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 backdrop-blur-sm border border-white/10 text-center"
              >
                <h3 className="text-lg font-bold mb-2">{person.name}</h3>
                <div className="text-gray-400 text-sm mb-1">as</div>
                <p className="text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500 mb-1">
                  {person.character}
                </p>
                <p className="text-sm text-gray-400">from {person.movie}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Final Farewell */}
      <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-4xl w-full text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: 'spring' }}
            className="text-8xl mb-8"
          >
            🎓
          </motion.div>

          <h2 className="text-4xl md:text-6xl font-bold mb-8">
            <span className="gradient-text">2026 Farewell</span>
          </h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-12 whitespace-pre-line"
          >
            {wrappedData.farewell.message}
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
            {wrappedData.farewell.stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + idx * 0.1 }}
                className="p-4 rounded-lg bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-white/10"
              >
                <p className="text-sm md:text-base text-gray-300">✨ {stat}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1, duration: 0.8 }}
            className="text-3xl md:text-5xl font-bold"
          >
            <span className="gradient-text">Class of 2026 - The Pioneers</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.3 }}
            className="text-xl text-gray-400 mt-8"
          >
            Made with ❤️ for MBA Tech AI
          </motion.p>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-500 text-sm border-t border-white/10">
        <p>MBA Tech AI | MPSTME, NMIMS | 2021-2026</p>
        <p className="mt-2">First Ever MBA Tech AI Batch</p>
      </footer>
    </main>
  );
}
