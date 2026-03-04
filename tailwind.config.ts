import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                arcade: {
                    bg: "#0a0e1a",
                    surface: "#111827",
                    border: "#1e293b",
                    "border-glow": "#6366f1",
                },
                neon: {
                    blue: "#00d4ff",
                    purple: "#a855f7",
                    pink: "#ec4899",
                    green: "#22c55e",
                    yellow: "#facc15",
                    red: "#ef4444",
                    orange: "#f97316",
                    cyan: "#06b6d4",
                },
            },
            fontFamily: {
                arcade: ['"Press Start 2P"', "monospace"],
                display: ['"Orbitron"', "sans-serif"],
                body: ['"Inter"', "sans-serif"],
            },
            animation: {
                "pulse-neon": "pulseNeon 2s ease-in-out infinite",
                "grid-scroll": "gridScroll 20s linear infinite",
                "glow": "glow 2s ease-in-out infinite alternate",
                "shake": "shake 0.5s ease-in-out",
                "score-pop": "scorePop 0.6s ease-out",
                "float": "float 3s ease-in-out infinite",
            },
            keyframes: {
                pulseNeon: {
                    "0%, 100%": { opacity: "1" },
                    "50%": { opacity: "0.5" },
                },
                gridScroll: {
                    "0%": { transform: "translateY(0)" },
                    "100%": { transform: "translateY(-50%)" },
                },
                glow: {
                    "0%": { boxShadow: "0 0 5px currentColor, 0 0 10px currentColor" },
                    "100%": { boxShadow: "0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor" },
                },
                shake: {
                    "0%, 100%": { transform: "translateX(0)" },
                    "10%, 30%, 50%, 70%, 90%": { transform: "translateX(-4px)" },
                    "20%, 40%, 60%, 80%": { transform: "translateX(4px)" },
                },
                scorePop: {
                    "0%": { transform: "scale(0.5)", opacity: "0" },
                    "50%": { transform: "scale(1.3)" },
                    "100%": { transform: "scale(1)", opacity: "1" },
                },
                float: {
                    "0%, 100%": { transform: "translateY(0)" },
                    "50%": { transform: "translateY(-10px)" },
                },
            },
            boxShadow: {
                neon: "0 0 5px theme('colors.neon.blue'), 0 0 20px theme('colors.neon.blue')",
                "neon-purple": "0 0 5px theme('colors.neon.purple'), 0 0 20px theme('colors.neon.purple')",
                "neon-green": "0 0 5px theme('colors.neon.green'), 0 0 20px theme('colors.neon.green')",
                "neon-red": "0 0 5px theme('colors.neon.red'), 0 0 20px theme('colors.neon.red')",
            },
        },
    },
    plugins: [],
};

export default config;
