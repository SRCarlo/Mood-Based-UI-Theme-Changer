import { moods } from "../data/moods";

export default function MoodSelector({ selectedMood, setSelectedMood }) {
  return (
    <div className="flex flex-wrap justify-center gap-4 mt-8">
      {Object.entries(moods).map(([key, mood]) => (
        <button
          key={key}
          onClick={() => setSelectedMood(key)}
          className={`px-5 py-3 rounded-xl shadow-lg transition-all duration-300 
            ${
              selectedMood === key
                ? "bg-white text-black scale-105"
                : "bg-black text-white hover:bg-white hover:text-black"
            } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500`}
        >
          {mood.name}
        </button>
      ))}
    </div>
  );
}
