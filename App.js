import React, { useState } from "react";

const THEMES = ["🦁 Jungle Adventure", "🧚 Fairy Magic", "🚀 Outer Space", "🐉 Dragon Quest", "🌊 Ocean Deep", "🍄 Enchanted Forest"];
const CHARACTERS = ["🦊 Brave Fox", "🧙 Tiny Wizard", "🐉 Clumsy Dragon", "🚀 Curious Astronaut", "🐢 Talking Turtle", "🦄 Lost Unicorn"];

export default function App() {
  const [theme, setTheme] = useState(THEMES[0]);
  const [character, setCharacter] = useState(CHARACTERS[0]);
  const [customHero, setCustomHero] = useState("");
  const [story, setStory] = useState("");
  const [storyTitle, setStoryTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const generateStory = () => {
    setLoading(true);
    setStory("");
    setStoryTitle("");

    const hero = customHero || character;

    setTimeout(() => {
      const longStory = `Once upon a time, ${hero} began a magical journey in the ${theme}. 🌈✨ The world was filled with glowing lights, sparkling rivers, and happy little creatures who welcomed every visitor with a smile.

As ${hero} walked deeper into this magical place, they discovered something unusual. A small problem had disturbed the peace of the land 😟. Trees were whispering, animals looked worried, and the sky seemed a little dim.

Even though it felt scary, ${hero} decided to be brave 💪. Step by step, they explored, asked for help, and listened carefully to the friends they met along the way. Slowly, they began to understand the problem.

With kindness, courage, and smart thinking 💖, ${hero} found a beautiful solution. The land became bright again, the animals cheered happily, and everything returned to normal. Everyone thanked ${hero} for their bravery.

At the end of the journey, ${hero} returned home with a heart full of joy 🌟. They learned that even the smallest act of courage can make a big difference, and every adventure teaches something magical.`;

      setStoryTitle("✨ The Magical Adventure of " + hero);
      setStory(longStory);
      setLoading(false);
    }, 1500);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #ffe0f0, #e0f7fa, #fff9c4)",
      padding: 20,
      fontFamily: "'Comic Sans MS', cursive"
    }}>

      <div style={{ textAlign: "center" }}>
        <h1 style={{ fontSize: 40, color: "#ff4081" }}>📖 Story Magic ✨</h1>
        <p style={{ color: "#ff80ab", fontSize: 18 }}>Create fun and magical stories for kids 🧸🌈</p>
      </div>

      <div style={card}>
        <h3>🌈 Choose Theme</h3>
        {THEMES.map(t => (
          <button key={t} onClick={() => setTheme(t)} style={button(theme === t)}>
            {t}
          </button>
        ))}
      </div>

      <div style={card}>
        <h3>🦊 Choose Hero</h3>
        {CHARACTERS.map(c => (
          <button key={c} onClick={() => { setCharacter(c); setCustomHero(""); }} style={button(character === c && !customHero)}>
            {c}
          </button>
        ))}
        <br /><br />
        <input
          type="text"
          placeholder="✨ Enter your own hero..."
          value={customHero}
          onChange={(e) => setCustomHero(e.target.value)}
          style={input}
        />
      </div>

      <div style={{ textAlign: "center" }}>
        <button onClick={generateStory} disabled={loading} style={mainButton}>
          {loading ? "✨ Creating Magic..." : "🪄 Generate Story"}
        </button>
      </div>

      {story && (
        <div style={storyBox}>
          <h2 style={{ color: "#ff4081" }}>{storyTitle}</h2>
          <p style={{ lineHeight: 1.9, fontSize: 16, whiteSpace: "pre-line" }}>
            {story}
          </p>
        </div>
      )}

    </div>
  );
}

/* Styles */


const card = {
  background: "white",
  padding: 20,
  borderRadius: 20,
  margin: "20px auto",
  maxWidth: 600,
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
};

const button = (active) => ({
  margin: 5,
  padding: "8px 15px",
  borderRadius: 20,
  border: "none",
  cursor: "pointer",
  background: active ? "#ff80ab" : "#f0f0f0",
  color: active ? "white" : "black",
  fontWeight: "bold"
});

const mainButton = {
  padding: "12px 25px",
  borderRadius: 30,
  border: "none",
  background: "linear-gradient(45deg, #ff4081, #ff80ab)",
  color: "white",
  fontSize: 18,
  cursor: "pointer",
  marginTop: 20
};

const input = {
  padding: 10,
  borderRadius: 10,
  border: "2px solid #ff80ab",
  width: "100%",
  maxWidth: 300
};

const storyBox = {
  background: "#fff3e0",
  padding: 20,
  borderRadius: 20,
  marginTop: 20,
  maxWidth: 600,
  margin: "20px auto",
  border: "3px dashed #ffcc80"
};

