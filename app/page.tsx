'use client';

import { motion } from 'framer-motion';
import Logo from '@/components/shared/Logo';
import { Heart, Shield, Sparkles, Users, TrendingUp, Clock, CheckCircle, Star, MessageCircle, Instagram, Twitter, Linkedin, Moon, Sun } from 'lucide-react';
import { useTheme } from './theme-provider';

export default function Home() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-50 bg-white/70 dark:bg-gray-900/80 backdrop-blur-xl border-b border-rose-200/60 dark:border-gray-700 transition-colors duration-300 shadow-sm"
      >
        <div className="container mx-auto px-4 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <motion.div
              whileHover={{ scale: 1.05 }}
            >
              <Logo size="md" />
            </motion.div>

            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              <a href="#features" className="text-sm lg:text-base text-gray-700 dark:text-gray-300 hover:text-pink-600 dark:hover:text-pink-400 transition-colors font-medium">Features</a>
              <a href="#how-it-works" className="text-sm lg:text-base text-gray-700 dark:text-gray-300 hover:text-pink-600 dark:hover:text-pink-400 transition-colors font-medium">How It Works</a>
              <a href="#testimonials" className="text-sm lg:text-base text-gray-700 dark:text-gray-300 hover:text-pink-600 dark:hover:text-pink-400 transition-colors font-medium">Testimonials</a>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
              <motion.button
                onClick={toggleTheme}
                whileHover={{ scale: 1.1, rotate: 180 }}
                whileTap={{ scale: 0.9 }}
                className="p-1.5 sm:p-2 rounded-full bg-pink-100 dark:bg-gray-700 text-pink-600 dark:text-pink-400 hover:bg-pink-200 dark:hover:bg-gray-600 transition-colors"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? <Moon className="w-4 h-4 sm:w-5 sm:h-5" /> : <Sun className="w-4 h-4 sm:w-5 sm:h-5" />}
              </motion.button>
              <a href="/login" className="hidden sm:inline-block px-4 md:px-6 py-1.5 md:py-2 text-sm md:text-base text-pink-600 dark:text-pink-400 font-semibold hover:text-pink-700 dark:hover:text-pink-300 transition-colors">
                Sign In
              </a>
              <a href="/login">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 sm:px-5 md:px-6 py-1.5 sm:py-2 text-sm md:text-base bg-gradient-to-r from-pink-600 to-rose-600 dark:from-pink-500 dark:to-rose-500 text-white rounded-full font-semibold hover:shadow-lg transition-shadow"
                >
                  Join Now
                </motion.button>
              </a>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-10 sm:py-16 md:py-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="flex justify-center mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="scale-[2.5] sm:scale-[3] md:scale-[3.5]">
                <Logo size="lg" />
              </div>
            </motion.div>
            <motion.p
              className="text-xl sm:text-2xl md:text-3xl text-gray-800 dark:text-gray-200 mb-3 sm:mb-4 font-semibold px-4 mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Modern Dating for Generous Relationships
            </motion.p>
            <motion.p
              className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 sm:mb-12 max-w-2xl mx-auto leading-relaxed px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Connect with people who value honesty, generosity, and mutually beneficial relationships.
              A platform where ambition meets opportunity.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-12 sm:mb-16 px-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 10px 40px rgba(236, 72, 153, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                className="px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 bg-gradient-to-r from-pink-600 to-rose-600 text-white rounded-full font-semibold text-base sm:text-lg shadow-lg hover:shadow-xl transition-all flex items-center gap-2 justify-center"
              >
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Get Started Free</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: "rgba(236, 72, 153, 0.1)" }}
                whileTap={{ scale: 0.95 }}
                className="px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 border-2 border-pink-600 text-pink-600 rounded-full font-semibold text-base sm:text-lg transition-all flex items-center gap-2 justify-center"
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Learn More</span>
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Stats Section */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-12 sm:mb-16 max-w-3xl mx-auto px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            {[
              { number: '100K+', label: 'Active Members' },
              { number: '50K+', label: 'Matches Made' },
              { number: '4.9/5', label: 'User Rating' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-pink-100 dark:border-gray-700"
                whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(236, 72, 153, 0.2)" }}
              >
                <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 dark:from-pink-400 dark:to-rose-400 bg-clip-text text-transparent">
                  {stat.number}
                </div>
                <div className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-12 sm:py-16 md:py-20 bg-white dark:bg-gray-800 transition-colors duration-300">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-8 sm:mb-12 md:mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-3 sm:mb-4 px-4">Why Choose Sugar?</h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
              Experience the next generation of meaningful connections
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Shield,
                title: 'Verified Profiles',
                description: 'Connect with genuine people who value quality relationships. Every profile is verified for authenticity.',
                color: 'from-pink-500 to-rose-500'
              },
              {
                icon: Heart,
                title: 'Privacy First',
                description: 'Your information is safe and secure with advanced privacy controls and end-to-end encryption.',
                color: 'from-rose-500 to-pink-600'
              },
              {
                icon: Sparkles,
                title: 'Smart Matching',
                description: 'Find compatible matches based on your preferences, lifestyle, and relationship goals using AI.',
                color: 'from-pink-600 to-rose-600'
              },
              {
                icon: Users,
                title: 'Quality Community',
                description: 'Join a community of successful, ambitious individuals seeking meaningful connections.',
                color: 'from-rose-600 to-pink-700'
              },
              {
                icon: TrendingUp,
                title: 'Success Stories',
                description: 'Join thousands of members who have found their perfect match on our platform.',
                color: 'from-pink-500 to-rose-600'
              },
              {
                icon: Clock,
                title: '24/7 Support',
                description: 'Our dedicated support team is always here to help you with any questions or concerns.',
                color: 'from-rose-500 to-pink-500'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="group p-6 sm:p-8 bg-gradient-to-br from-white to-pink-50 dark:from-gray-700 dark:to-gray-800 rounded-2xl sm:rounded-3xl shadow-sm border border-pink-100 dark:border-gray-600 hover:border-pink-300 dark:hover:border-pink-500 transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(236, 72, 153, 0.2)" }}
              >
                <motion.div
                  className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mb-4 sm:mb-6 bg-gradient-to-r ${feature.color} rounded-xl sm:rounded-2xl flex items-center justify-center`}
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <feature.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
                </motion.div>
                <h3 className="text-xl sm:text-2xl font-semibold mb-2 sm:mb-3 text-gray-900 dark:text-gray-100">{feature.title}</h3>
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-pink-50 to-rose-50 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-8 sm:mb-12 md:mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-3 sm:mb-4 px-4">How It Works</h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
              Get started in three simple steps
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {[
              {
                step: '01',
                title: 'Create Your Profile',
                description: 'Sign up and create a detailed profile that showcases your personality, interests, and what you\'re looking for.',
                icon: Users
              },
              {
                step: '02',
                title: 'Browse & Match',
                description: 'Explore verified profiles and connect with people who match your preferences and lifestyle goals.',
                icon: Heart
              },
              {
                step: '03',
                title: 'Start Connecting',
                description: 'Chat, meet, and build meaningful relationships in a safe and supportive environment.',
                icon: MessageCircle
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                className="flex flex-col sm:flex-row gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-10 md:mb-12 items-start"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <motion.div
                  className="flex-shrink-0 w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 bg-gradient-to-r from-pink-600 to-rose-600 dark:from-pink-500 dark:to-rose-500 rounded-xl sm:rounded-2xl flex items-center justify-center text-white font-bold text-xl sm:text-2xl"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  {step.step}
                </motion.div>
                <div className="flex-1 bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-2xl shadow-sm border border-pink-100 dark:border-gray-700">
                  <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                    <step.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-pink-600 dark:text-pink-400 flex-shrink-0" />
                    <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-gray-100">{step.title}</h3>
                  </div>
                  <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-12 sm:py-16 md:py-20 bg-white dark:bg-gray-800 transition-colors duration-300">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-8 sm:mb-12 md:mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-3 sm:mb-4 px-4">What Our Members Say</h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
              Real stories from real people
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {[
              {
                name: 'Sarah M.',
                role: 'Entrepreneur',
                content: 'I found my perfect match within weeks! The platform is professional, safe, and the community is amazing.',
                rating: 5
              },
              {
                name: 'James T.',
                role: 'Business Executive',
                content: 'Finally, a dating platform that understands what I\'m looking for. The verification process gives me peace of mind.',
                rating: 5
              },
              {
                name: 'Emily R.',
                role: 'Model',
                content: 'The privacy features are top-notch. I feel safe and in control of my connections here.',
                rating: 5
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-white to-pink-50 dark:from-gray-700 dark:to-gray-800 p-6 sm:p-8 rounded-2xl sm:rounded-3xl shadow-sm border border-pink-100 dark:border-gray-600"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, boxShadow: "0 15px 35px rgba(236, 72, 153, 0.15)" }}
              >
                <div className="flex gap-1 mb-3 sm:mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 mb-4 sm:mb-6 italic leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-pink-600 to-rose-600 dark:from-pink-500 dark:to-rose-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <div className="text-sm sm:text-base font-semibold text-gray-900 dark:text-gray-100">{testimonial.name}</div>
                    <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-r from-pink-600 to-rose-600 dark:from-pink-700 dark:to-rose-700">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 px-4">Ready to Find Your Match?</h2>
            <p className="text-base sm:text-lg md:text-xl text-pink-100 dark:text-pink-200 mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
              Join thousands of successful members who have found meaningful connections
            </p>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 sm:px-10 md:px-12 py-4 sm:py-5 bg-white dark:bg-gray-100 text-pink-600 dark:text-pink-700 rounded-full font-bold text-base sm:text-lg shadow-2xl hover:shadow-3xl transition-all flex items-center gap-2 mx-auto"
            >
              <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6" />
              <span>Start Your Journey Today</span>
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black text-white py-10 sm:py-12 md:py-16 transition-colors duration-300">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 md:gap-12 mb-8 sm:mb-10 md:mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Heart className="w-8 h-8 text-pink-500 fill-pink-500 flex-shrink-0" />
                <span className="text-2xl font-bold font-logo bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent whitespace-nowrap">
                  Sugar
                </span>
              </div>
              <p className="text-sm sm:text-base text-gray-400 dark:text-gray-500 leading-relaxed">
                Modern dating for generous relationships. Where ambition meets opportunity.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4">Company</h3>
              <ul className="space-y-2 text-sm sm:text-base text-gray-400">
                <li><a href="#" className="hover:text-pink-400 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Press</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Blog</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4">Support</h3>
              <ul className="space-y-2 text-sm sm:text-base text-gray-400">
                <li><a href="#" className="hover:text-pink-400 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Safety</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <motion.a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <Instagram className="w-5 h-5" />
                </motion.a>
                <motion.a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <Twitter className="w-5 h-5" />
                </motion.a>
                <motion.a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <Linkedin className="w-5 h-5" />
                </motion.a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-6 sm:pt-8 text-center text-gray-400">
            <p className="text-sm sm:text-base">&copy; 2025 Sugar. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
