
import { useTheme } from "../../hooks/useTheme";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      title="Toggle theme"
      className="w-10 h-10 flex items-center justify-center bg-[#F0D8CC] dark:bg-[#302438] text-[#241A2B] dark:text-[#FFF0E8] hover:bg-[#E6A17E] dark:hover:bg-[#493747] rounded-full border border-[#F0D8CC] dark:border-[#493747] transition-all duration-300 hover:scale-110"
    >
      <span className="text-lg">
        {theme === "light" ? "🌙" : "☀️"}
      </span>
    </button>
  );
};

export default ThemeToggle;
