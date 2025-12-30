
import React, { useState } from 'react';

interface MagicControlsProps {
  onMagic: (prompt: string) => void;
  isLoading: boolean;
}

export const MagicControls: React.FC<MagicControlsProps> = ({ onMagic, isLoading }) => {
  const [prompt, setPrompt] = useState('');

  const PRESETS = [
    { label: "Retro Filter 🎞️", prompt: "Add a warm, nostalgic retro vintage filter" },
    { label: "Add a Rainbow 🌈", prompt: "Add a beautiful magical rainbow in the sky" },
    { label: "Make it Sparkle ✨", prompt: "Add magical floating stars and sparkles all around" },
    { label: "Cartoon Me 🎨", prompt: "Turn this photo into a bright, thick-outlined preschool cartoon illustration" },
    { label: "Add Balloons 🎈", prompt: "Add colorful floating party balloons" },
    { label: "Silly Monsters 👾", prompt: "Add small, friendly, smiling blue monsters peeking from behind things" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isLoading) {
      onMagic(prompt);
      setPrompt('');
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-xl border-4 border-purple-100 w-full">
      <h3 className="text-xl font-bold text-purple-700 mb-4 flex items-center gap-2">
        <span>🪄</span> Magic Spells
      </h3>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
        {PRESETS.map((preset) => (
          <button
            key={preset.label}
            onClick={() => !isLoading && onMagic(preset.prompt)}
            disabled={isLoading}
            className="text-sm font-bold p-3 rounded-2xl bg-purple-50 text-purple-600 hover:bg-purple-100 transition-colors border-2 border-transparent hover:border-purple-300 disabled:opacity-50"
          >
            {preset.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Tell Flooby what to change... (e.g. 'Add a puppy')"
          disabled={isLoading}
          className="w-full bg-sky-50 border-2 border-sky-200 rounded-2xl px-5 py-4 text-sky-800 placeholder-sky-300 focus:outline-none focus:border-sky-400 disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={isLoading || !prompt.trim()}
          className="absolute right-2 top-2 bottom-2 bg-pink-500 hover:bg-pink-600 text-white px-6 rounded-xl font-bold shadow-md transition-all active:scale-95 disabled:opacity-50"
        >
          {isLoading ? "Wait..." : "Magic!"}
        </button>
      </form>
    </div>
  );
};
