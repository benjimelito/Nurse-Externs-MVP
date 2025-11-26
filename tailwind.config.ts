import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			fontFamily: {
				sans: ['MarkforHCA', 'ui-sans-serif', 'system-ui', 'sans-serif'],
			},
			colors: {
					border: 'hsl(var(--border))',
					input: 'hsl(var(--input))',
					ring: 'hsl(var(--ring))',
					background: 'hsl(var(--background))',
					foreground: 'hsl(var(--foreground))',
					primary: {
						DEFAULT: 'hsl(var(--primary))',
						foreground: 'hsl(var(--primary-foreground))'
					},
					secondary: {
						DEFAULT: 'hsl(var(--secondary))',
						foreground: 'hsl(var(--secondary-foreground))'
					},
					destructive: {
						DEFAULT: 'hsl(var(--destructive))',
						foreground: 'hsl(var(--destructive-foreground))'
					},
					muted: {
						DEFAULT: 'hsl(var(--muted))',
						foreground: 'hsl(var(--muted-foreground))'
					},
					accent: {
						DEFAULT: 'hsl(var(--accent))',
						foreground: 'hsl(var(--accent-foreground))'
					},
					popover: {
						DEFAULT: 'hsl(var(--popover))',
						foreground: 'hsl(var(--popover-foreground))'
					},
					card: {
						DEFAULT: 'hsl(var(--card))',
						foreground: 'hsl(var(--card-foreground))'
					},
					sidebar: {
						DEFAULT: 'hsl(var(--sidebar-background))',
						foreground: 'hsl(var(--sidebar-foreground))',
						primary: 'hsl(var(--sidebar-primary))',
						'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
						accent: 'hsl(var(--sidebar-accent))',
						'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
						border: 'hsl(var(--sidebar-border))',
						ring: 'hsl(var(--sidebar-ring))'
					},

					// Neutron Design System palette
					plain: {
						'0': 'rgb(255, 255, 255)',
						'100': 'rgb(0, 0, 0)'
					},
					gray: {
						'0': 'rgb(246, 246, 246)',
						'10': 'rgb(226, 226, 226)',
						'20': 'rgb(200, 200, 200)',
						'30': 'rgb(176, 176, 176)',
						'40': 'rgb(155, 155, 155)',
						'50': 'rgb(133, 133, 133)',
						'60': 'rgb(111, 111, 111)',
						'70': 'rgb(85, 85, 85)',
						'80': 'rgb(57, 57, 57)',
						'90': 'rgb(31, 31, 31)',
						'100': 'rgb(25, 25, 25)'
					},
					red: {
						'0': 'rgb(251, 245, 244)',
						'10': 'rgb(255, 218, 212)',
						'20': 'rgb(253, 181, 171)',
						'30': 'rgb(255, 143, 130)',
						'40': 'rgb(255, 103, 93)',
						'50': 'rgb(232, 75, 71)',
						'60': 'rgb(204, 52, 53)',
						'70': 'rgb(156, 39, 39)',
						'80': 'rgb(109, 24, 24)',
						'90': 'rgb(60, 16, 11)',
						'100': 'rgb(44, 16, 10)'
					},
					orange: {
						'0': 'rgb(250, 245, 241)',
						'10': 'rgb(246, 222, 203)',
						'20': 'rgb(237, 190, 152)',
						'30': 'rgb(237, 156, 108)',
						'40': 'rgb(234, 123, 71)',
						'50': 'rgb(223, 88, 40)',
						'60': 'rgb(191, 70, 32)',
						'70': 'rgb(153, 45, 21)',
						'80': 'rgb(108, 26, 17)',
						'90': 'rgb(68, 6, 4)',
						'100': 'rgb(48, 12, 14)'
					},
					yellow: {
						'0': 'rgb(253, 245, 233)',
						'10': 'rgb(244, 224, 189)',
						'20': 'rgb(231, 194, 120)',
						'30': 'rgb(215, 169, 61)',
						'40': 'rgb(194, 147, 9)',
						'50': 'rgb(167, 125, 0)',
						'60': 'rgb(140, 105, 0)',
						'70': 'rgb(108, 80, 0)',
						'80': 'rgb(73, 54, 0)',
						'90': 'rgb(41, 30, 2)',
						'100': 'rgb(31, 23, 3)'
					},
					green: {
						'0': 'rgb(242, 249, 236)',
						'10': 'rgb(211, 233, 194)',
						'20': 'rgb(169, 212, 137)',
						'30': 'rgb(131, 193, 87)',
						'40': 'rgb(100, 172, 51)',
						'50': 'rgb(84, 148, 40)',
						'60': 'rgb(70, 125, 32)',
						'70': 'rgb(52, 95, 22)',
						'80': 'rgb(34, 64, 13)',
						'90': 'rgb(22, 35, 10)',
						'100': 'rgb(19, 27, 9)'
					},
					blue: {
						'0': 'rgb(243, 247, 253)',
						'10': 'rgb(211, 229, 242)',
						'20': 'rgb(170, 204, 241)',
						'30': 'rgb(111, 185, 242)',
						'40': 'rgb(62, 164, 236)',
						'50': 'rgb(24, 142, 211)',
						'60': 'rgb(0, 119, 181)',
						'70': 'rgb(0, 90, 141)',
						'80': 'rgb(0, 60, 107)',
						'90': 'rgb(0, 31, 73)',
						'100': 'rgb(3, 23, 62)'
					},
					teal: {
						'0': 'rgb(239, 248, 252)',
						'10': 'rgb(211, 230, 237)',
						'20': 'rgb(164, 207, 223)',
						'30': 'rgb(119, 187, 210)',
						'40': 'rgb(85, 167, 192)',
						'50': 'rgb(50, 145, 172)',
						'60': 'rgb(53, 121, 141)',
						'70': 'rgb(43, 92, 107)',
						'80': 'rgb(34, 61, 70)',
						'90': 'rgb(11, 35, 42)',
						'100': 'rgb(9, 27, 32)'
					},
					purple: {
						'0': 'rgb(246, 246, 250)',
						'10': 'rgb(224, 225, 249)',
						'20': 'rgb(193, 197, 250)',
						'30': 'rgb(165, 172, 246)',
						'40': 'rgb(140, 151, 232)',
						'50': 'rgb(117, 129, 208)',
						'60': 'rgb(93, 107, 185)',
						'70': 'rgb(70, 81, 143)',
						'80': 'rgb(47, 55, 99)',
						'90': 'rgb(26, 30, 56)',
						'100': 'rgb(20, 23, 44)'
					},
					navy: {
						'0': 'rgb(243, 247, 253)',
						'10': 'rgb(211, 229, 242)',
						'20': 'rgb(170, 204, 241)',
						'30': 'rgb(111, 185, 242)',
						'40': 'rgb(62, 164, 236)',
						'50': 'rgb(24, 142, 211)',
						'60': 'rgb(0, 119, 181)',
						'70': 'rgb(0, 90, 141)',
						'80': 'rgb(0, 60, 107)',
						'90': 'rgb(0, 31, 73)',
						'100': 'rgb(3, 23, 62)'
					}
				}
,
				borderRadius: {
					lg: 'var(--radius)',
					md: 'calc(var(--radius) - 2px)',
					sm: 'calc(var(--radius) - 4px)'
				},
				keyframes: {
					'accordion-down': {
						from: { height: '0' },
						to: { height: 'var(--radix-accordion-content-height)' }
					},
					'accordion-up': {
						from: { height: 'var(--radix-accordion-content-height)' },
						to: { height: '0' }
					}
				},
				animation: {
					'accordion-down': 'accordion-down 0.2s ease-out',
					'accordion-up': 'accordion-up 0.2s ease-out'
				}
			}
		},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
