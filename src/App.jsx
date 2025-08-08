import { FiSun, FiMoon, FiPlay, FiPause } from "react-icons/fi";
import { useState, useRef, useEffect } from "react";
import MoodSelector from "./components/MoodSelector";
import { moods } from "./data/moods";

function App() {
  const [selectedMood, setSelectedMood] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const handleMoodChange = (moodKey) => {
    setSelectedMood(moodKey);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    const audio = new Audio(moods[moodKey].sound);
    audio.loop = true;
    audio.volume = 0.5;
    audio.play().catch(console.warn);
    audioRef.current = audio;
    setIsPlaying(true);
  };

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(console.warn);
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const mood = moods[selectedMood];

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-between
        transition-colors duration-1000
        ${
          mood
            ? darkMode
              ? mood.darkGradient
              : mood.lightGradient
            : darkMode
            ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-950"
            : "bg-gradient-to-br from-gray-100 via-gray-50 to-gray-200"
        }
      `}
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* Project Title */}
      <header className="w-full max-w-4xl px-6 pt-8 pb-6 text-center">
  <h1 className="text-4xl font-extrabold tracking-tight text-black dark:text-black select-none">
    Mood-Based UI Theme Changer
  </h1>
</header>


      {/* Main content with toggles inside corners */}
      <main className="relative max-w-3xl w-full px-6 py-16 bg-white/20 dark:bg-black/40 rounded-3xl backdrop-blur-md shadow-xl mx-4 text-center">
        {/* Dark Mode toggle top-left corner */}
        <button
          onClick={toggleDarkMode}
          aria-label="Toggle Dark Mode"
          className="absolute top-4 left-4 p-2 rounded-full
            bg-black/20 dark:bg-white/20
            text-white dark:text-black
            hover:bg-black/40 dark:hover:bg-white/40
            transition"
        >
          {darkMode ? <FiSun size={24} /> : <FiMoon size={24} />}
        </button>

        {/* Audio toggle top-right corner */}
        <button
          onClick={toggleAudio}
          disabled={!selectedMood}
          aria-label={isPlaying ? "Pause music" : "Play music"}
          className={`absolute top-4 right-4 p-2 rounded-full
            transition select-none
            ${
              selectedMood
                ? isPlaying
                  ? "bg-red-600 text-white hover:bg-red-700"
                  : "bg-green-600 text-white hover:bg-green-700"
                : "bg-gray-400 text-gray-100 cursor-not-allowed"
            }
          `}
        >
          {isPlaying ? <FiPause size={24} /> : <FiPlay size={24} />}
        </button>

        {/* Mood Title */}
        <h2
          className={`text-6xl font-extrabold mb-6 tracking-tight leading-tight
          ${mood ? mood.text : "text-gray-900 dark:text-gray-100"}`}
        >
          {mood ? mood.name : "Select a Mood"}
        </h2>

        <p
          className={`text-xl mb-10 max-w-xl mx-auto
          ${mood ? mood.text : "text-gray-700 dark:text-gray-300"}`}
          style={{ letterSpacing: "0.03em" }}
        >
          The UI and background music adapt to your mood. Choose one below.
        </p>

        <MoodSelector
          selectedMood={selectedMood}
          setSelectedMood={handleMoodChange}
        />
      </main>

      {/* Simple premium footer */}
      <footer className="max-w-4xl w-full py-8 px-6 text-center text-gray-600 dark:text-gray-400 select-none text-base font-semibold">
        © 2025 Made with{" "}
        <span className="text-red-500 animate-pulse" aria-label="love">
          ♥
        </span>{" "}
        by{" "}
        <a
          href="https://github.com/SRCarlo"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-gray-900 dark:hover:text-gray-100 transition"
        >
          SRCarlo
        </a>
      </footer>
    </div>
  );
}

export default App;
