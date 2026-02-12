/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
    presets: [require("nativewind/preset")],
    theme: {
        extend: {
            colors: {
                primary: "#FF4081", // Vibrant Pink
                secondary: "#6200EA", // Deep Purple
                accent: "#00E5FF", // Cyan
                background: "#F8F9FA", // Light Gray
                card: "#FFFFFF",
                text: "#121212",
                "text-secondary": "#757575",
            },
            fontFamily: {
                poppins: ["Poppins_400Regular"],
                "poppins-bold": ["Poppins_700Bold"],
                "ptsans": ["PTSans_400Regular"],
                "ptsans-bold": ["PTSans_700Bold"],
            },
        },
    },
    plugins: [],
}
