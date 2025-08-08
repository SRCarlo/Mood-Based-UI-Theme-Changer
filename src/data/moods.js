import HappySound from "../assets/audio/Happy.mp3";
import SadSound from "../assets/audio/Sad.mp3";
import CreativeSound from "../assets/audio/Creative.mp3";
import FocusedSound from "../assets/audio/Focused.mp3";

export const moods = {
  happy: {
    name: "Happy",
    lightGradient: "bg-gradient-to-br from-yellow-300 to-orange-400",
    darkGradient: "bg-gradient-to-br from-yellow-700 to-orange-900",
    text: "text-orange-900",
    font: "font-bold",
    sound: HappySound,
  },
  sad: {
    name: "Sad",
    lightGradient: "bg-gradient-to-br from-blue-500 to-indigo-600",
    darkGradient: "bg-gradient-to-br from-blue-900 to-indigo-900",
    text: "text-white",
    font: "italic",
    sound: SadSound,
  },
  focused: {
    name: "Focused",
    lightGradient: "bg-gradient-to-br from-slate-400 to-slate-600",
    darkGradient: "bg-gradient-to-br from-slate-800 to-slate-900",
    text: "text-white",
    font: "font-medium",
    sound: FocusedSound,
  },
  creative: {
    name: "Creative",
    lightGradient: "bg-gradient-to-br from-pink-400 to-purple-500",
    darkGradient: "bg-gradient-to-br from-pink-800 to-purple-900",
    text: "text-white",
    font: "font-semibold",
    sound: CreativeSound,
  },
};
