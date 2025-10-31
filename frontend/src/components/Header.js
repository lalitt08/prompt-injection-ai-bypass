import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import ThemeToggle from './ui/ThemeToggle';

const Header = () => {
  const { isDark } = useTheme();

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[var(--bg)]/80 border-b border-[var(--surface-solid)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-4"
          >
            <div className="relative">
              <h1 className="font-mono text-2xl font-bold text-[var(--accent-1)] neon-glow">
                INJECTBUDDY
              </h1>
              {isDark && (
                <motion.h1
                  className="absolute top-0 left-0 font-mono text-2xl font-bold text-red-500 opacity-70"
                  animate={{ x: [-1, 1, -1], y: [-1, 1, -1] }}
                  transition={{ duration: 0.3, repeat: Infinity, repeatType: "reverse" }}
                >
                  INJECTBUDDY
                </motion.h1>
              )}
            </div>
            <div className="hidden sm:block">
              <p className="font-mono text-sm text-[var(--text-muted)]">
                AI System Infiltration Tool
              </p>
            </div>
          </motion.div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a
              href="#app"
              className="font-mono text-sm text-[var(--text-muted)] hover:text-[var(--accent-1)] transition-colors"
            >
              App
            </a>
            <a
              href="#docs"
              className="font-mono text-sm text-[var(--text-muted)] hover:text-[var(--accent-1)] transition-colors"
            >
              Docs
            </a>
            <a
              href="#ethics"
              className="font-mono text-sm text-[var(--text-muted)] hover:text-[var(--accent-1)] transition-colors"
            >
              Ethics
            </a>
          </nav>

          {/* Theme Toggle & Attribution */}
          <div className="flex items-center space-x-4">
            <div className="hidden lg:block">
              <p className="font-mono text-xs text-[var(--text-muted)]">
                💻 Built by{' '}
                <a
                  href="https://www.linkedin.com/in/lalitsangore/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--accent-1)] hover:underline"
                >
                  Lalit Sangore
                </a>
                {' '}— Made for Education Purpose
              </p>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;