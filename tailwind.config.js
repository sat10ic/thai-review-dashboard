/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: ['class'],
	content: [
		'./pages/**/*.{ts,tsx}',
		'./components/**/*.{ts,tsx}',
		'./app/**/*.{ts,tsx}',
		'./src/**/*.{ts,tsx}',
	],
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				sm: '640px',
				md: '768px',
				lg: '1024px',
				xl: '1280px',
				'2xl': '1400px',
			},
		},
		extend: {
			colors: {
				// Modern Minimalism Premium - Primary (Modern Blue)
				primary: {
					50: '#E6F0FF',
					100: '#CCE0FF',
					500: '#0066FF',
					600: '#0052CC',
					900: '#003D99',
					DEFAULT: '#0066FF',
					foreground: '#FFFFFF',
				},
				// Neutrals (Cool Gray)
				neutral: {
					50: '#FAFAFA',
					100: '#F5F5F5',
					200: '#E5E5E5',
					500: '#A3A3A3',
					700: '#404040',
					900: '#171717',
				},
				// Semantic Colors
				success: {
					DEFAULT: '#10B981',
					500: '#10B981',
				},
				warning: {
					DEFAULT: '#F59E0B',
					500: '#F59E0B',
				},
				error: {
					DEFAULT: '#EF4444',
					500: '#EF4444',
				},
				info: {
					DEFAULT: '#3B82F6',
					500: '#3B82F6',
				},
				// Background System
				background: '#FAFAFA',
				surface: '#FFFFFF',
				foreground: '#171717',
			},
			fontFamily: {
				sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
				thai: ['Inter', 'Sarabun', 'Noto Sans Thai', 'system-ui', 'sans-serif'],
			},
			fontSize: {
				hero: ['64px', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
				title: ['48px', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '700' }],
				subtitle: ['32px', { lineHeight: '1.3', letterSpacing: '0', fontWeight: '600' }],
				large: ['20px', { lineHeight: '1.6', letterSpacing: '0', fontWeight: '400' }],
				body: ['16px', { lineHeight: '1.6', letterSpacing: '0', fontWeight: '400' }],
				small: ['14px', { lineHeight: '1.5', letterSpacing: '0', fontWeight: '400' }],
				caption: ['12px', { lineHeight: '1.4', letterSpacing: '0.01em', fontWeight: '400' }],
			},
			spacing: {
				1: '8px',
				2: '16px',
				3: '24px',
				4: '32px',
				6: '48px',
				8: '64px',
				12: '96px',
			},
			borderRadius: {
				base: '12px',
				card: '16px',
				modal: '24px',
				full: '9999px',
			},
			boxShadow: {
				card: '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)',
				'card-hover': '0 10px 15px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05)',
				modal: '0 20px 25px rgba(0, 0, 0, 0.1), 0 10px 10px rgba(0, 0, 0, 0.04)',
			},
			transitionDuration: {
				fast: '200ms',
				base: '250ms',
				slow: '300ms',
			},
			transitionTimingFunction: {
				default: 'ease-out',
				elegant: 'ease-in-out',
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				shimmer: 'shimmer 1.5s ease-in-out infinite',
			},
			keyframes: {
				'accordion-down': {
					from: { height: 0 },
					to: { height: 'var(--radix-accordion-content-height)' },
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: 0 },
				},
				shimmer: {
					'0%': { backgroundPosition: '-1000px 0' },
					'100%': { backgroundPosition: '1000px 0' },
				},
			},
		},
	},
	plugins: [require('tailwindcss-animate')],
}
