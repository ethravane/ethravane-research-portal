import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: { colors: { paper: "#F4F0E7", ink: "#242321", clay: "#D96F52", muted: "#77736C" }, fontFamily: { display: ["Georgia", "serif"] } } },
  plugins: []
};
export default config;
