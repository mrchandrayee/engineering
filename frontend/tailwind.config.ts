import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { ink: "#101b2b", navy: "#14243a", aqua: "#54d6c8" } } },
  plugins: []
};
export default config;
