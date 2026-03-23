import { useState } from "react";

const THEMES = ["🦁 Jungle Adventure", "🧚 Fairy Magic", "🚀 Outer Space", "🐉 Dragon Quest", "🌊 Ocean Deep", "🍄 Enchanted Forest"];
const CHARACTERS = ["a brave little fox", "a tiny wizard", "a clumsy dragon", "a curious astronaut", "a talking turtle", "a lost unicorn"];
const LENGTHS = ["Tiny (2–3 sentences)", "Short (1 paragraph)", "Medium (2 paragraphs)"];

export default function KidsStoryGenerator() {
  const [theme, setTheme] = useState(THEMES[0]);
  const [character, setCharacter] = useState(CHARACTERS[0]);
  const [length, setLength] = useState(LENGTHS[1]);
  const [customHero, setCustomHero] = useState("");
  const [story, setStory] = useState("");
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");
  const [storyTitle, setStoryTitle] = useState("");

  const lengthMap = {
    "Tiny (2–3 sentences)": "2-3 sentences",
    "Short (1 paragraph)": "1 short paragraph",
    "Medium (2 paragraphs)": "2 paragraphs",
  };

  const generateStory = async () => {
    setLoading(true);
    setError("");
    setStory("");
    setStoryTitle("");
    const hero = customHero.trim() || character;
    const prompt = `Write a fun, imaginative children's story (ages 4–8) featuring ${hero} in a ${theme.replace(/^[^ ]+ /, "")} setting. Length: ${lengthMap[length]}. Make it joyful, safe, and end happily. Start with a creative story title on the first line (just the title, no label), then the story.`;
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      const text = data.content?.map(b => b.text || "").join("") || "";
      const lines = text.trim().split("\n").filter(l => l.trim());
      setStoryTitle(lines[0] || "");
      setStory(lines.slice(1).join("\n\n") || text);
    } catch (e) {
      setError("Oops! The story fairy is sleeping. Try again!");
    }
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #fff8e1 0%, #fce4ec 50%, #e8f5e9 100%)",
      fontFamily: "'Fredoka One', 'Nunito', cursive, sans-serif",
      padding: "24px 16px",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@400;600;800&display=swap');
        .card { background: white; border-radius: 28px; box-shadow: 6px 6px 0 #f8bbd0, 0 0 0 2px #ffe0b2; padding: 28px; margin-bottom: 20px; }
        .chip { display: inline-block; padding: 8px 18px; border-radius: 999px; border: 2.5px solid transparent; cursor: pointer; margin: 5px; font-size: 14px; font-family: 'Nunito', sans-serif; font-weight: 700; transition: all 0.18s; background: #f3f3f3; }
        .chip:hover { transform: translateY(-2px); }
        .chip.active { background: #ff8a65; color: white; border-color: #ff5722; box-shadow: 3px 3px 0 #ff5722; }
        .gen-btn { background: linear-gradient(135deg, #ff6b6b, #ffa07a); color: white; border: none; border-radius: 999px; padding: 16px 40px; font-size: 20px; font-family: 'Fredoka One', cursive; cursor: pointer; box-shadow: 4px 4px 0 #e64a19; transition: all 0.15s; width: 100%; }
        .gen-btn:hover:not(:disabled) { transform: translateY(-3px); box-shadow: 6px 6px 0 #e64a19; }
        .gen-btn:active:not(:disabled) { transform: translateY(1px); box-shadow: 2px 2px 0 #e64a19; }
        .gen-btn:disabled { opacity: 0.7; cursor: not-allowed; }
        .story-box { background: linear-gradient(145deg, #fffde7, #fff8e1); border-radius: 24px; border: 3px dashed #ffcc02; padding: 28px; margin-top: 20px; animation: fadeUp 0.5s ease; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .star-float { display: inline-block; animation: bounce 1s infinite alternate; }
        @keyframes bounce { from { transform: translateY(0px); } to { transform: translateY(-6px); } }
        .bounce-stars span { animation-delay: calc(var(--i) * 0.15s); }
        input[type=text] { width: 100%; padding: 12px 16px; border-radius: 14px; border: 2.5px solid #ffe0b2; font-size: 15px; font-family: 'Nunito', sans-serif; font-weight: 600; outline: none; box-sizing: border-box; }
        input[type=text]:focus { border-color: #ff8a65; }
        .label { font-family: 'Fredoka One', cursive; font-size: 18px; color: #e65100; margin-bottom: 8px; display: block; }
        .tag { display: inline-block; background: #fff3e0; color: #e65100; border-radius: 8px; padding: 3px 10px; font-size: 13px; font-weight: 700; margin-right: 6px; }
      `}</style>

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 28 }}>
        <div style={{ fontSize: 54 }} className="star-float">📖</div>
        <h1 style={{ fontFamily: "'Fredoka One', cursive", fontSize: "clamp(30px, 7vw, 48px)", color: "#e64a19", margin: "8px 0 4px", lineHeight: 1.1 }}>
          Story Magic
        </h1>
        <p style={{ fontFamily: "'Nunito', sans-serif", color: "#ff8a65", fontSize: 16, fontWeight: 700, margin: 0 }}>
          ✨ Create enchanting tales for little dreamers ✨
        </p>
      </div>

      {/* Controls */}
      <div style={{ maxWidth: 640, margin: "0 auto" }}>
        <div className="card">
          <span className="label">🌈 Pick a Theme</span>
          <div>
            {THEMES.map(t => (
              <span key={t} className={`chip ${theme === t ? "active" : ""}`} onClick={() => setTheme(t)}>{t}</span>
            ))}
          </div>
        </div>

        <div className="card">
          <span className="label">🦊 Choose Your Hero</span>
          <div>
            {CHARACTERS.map(c => (
              <span key={c} className={`chip ${character === c && !customHero ? "active" : ""}`} onClick={() => { setCharacter(c); setCustomHero(""); }}>
                {c}
              </span>
            ))}
          </div>
          <div style={{ marginTop: 14 }}>
            <input type="text" placeholder="Or type your own hero... (e.g. a purple penguin)" value={customHero} onChange={e => setCustomHero(e.target.value)} />
          </div>
        </div>

        <div className="card">
          <span className="label">📏 Story Length</span>
          <div>
            {LENGTHS.map(l => (
              <span key={l} className={`chip ${length === l ? "active" : ""}`} onClick={() => setLength(l)}>{l}</span>
            ))}
          </div>
        </div>

        <button className="gen-btn" onClick={generateStory} disabled={loading}>
          {loading ? "✨ Writing your story..." : "🪄 Generate Story!"}
        </button>

        {error && <p style={{ color: "#e53935", textAlign: "center", marginTop: 12, fontFamily: "'Nunito', sans-serif", fontWeight: 700 }}>{error}</p>}

        {loading && (
          <div style={{ textAlign: "center", marginTop: 28, fontFamily: "'Fredoka One', cursive", color: "#ff8a65", fontSize: 20 }}>
            <span>🌟 </span>
            {["Once", "upon", "a", "time..."].map((w, i) => (
              <span key={w} style={{ animationDelay: `${i * 0.25}s`, display: "inline-block", animation: "bounce 0.7s infinite alternate", marginRight: 4, animationDelay: `${i * 0.2}s` }}>{w}</span>
            ))}
          </div>
        )}

        {story && (
          <div className="story-box">
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <span style={{ fontSize: 28 }}>📜</span>
              <h2 style={{ fontFamily: "'Fredoka One', cursive", color: "#e64a19", margin: 0, fontSize: "clamp(20px, 5vw, 26px)" }}>{storyTitle}</h2>
            </div>
            <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
              <span className="tag">{theme}</span>
              <span className="tag">{customHero || character}</span>
              <span className="tag">{length}</span>
            </div>
            <p style={{ fontFamily: "'Nunito', sans-serif", fontSize: 17, lineHeight: 1.85, color: "#4a3728", margin: 0, whiteSpace: "pre-wrap" }}>{story}</p>
            <div style={{ textAlign: "right", marginTop: 16, fontSize: 22 }}>🌙 ⭐ 🌙</div>
          </div>
        )}
      </div>
    </div>
  );
}