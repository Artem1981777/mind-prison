import { useState, useEffect } from "react";

const PRISON_MODES = [
  { name: "Solitary Confinement", emoji: "🔒", color: "#dc2626", desc: "Complete isolation. No transactions." },
  { name: "Interrogation Loop", emoji: "💀", color: "#7c3aed", desc: "Answer every N blocks or burn 5%" },
  { name: "Hallucination Mode", emoji: "👁️", color: "#0891b2", desc: "Block hash generates nightmare visions" },
  { name: "Public Trial", emoji: "⚖️", color: "#d97706", desc: "Community votes your fate on-chain" },
];

const CRIMES = [
  "I paper-handed Bitcoin at $16k",
  "I FOMOed into LUNA top",
  "I looked at charts 47 times today",
  "I sold my stack to buy a car",
  "I told others to sell their BTC",
  "I trusted a random CT influencer",
];

const HALLUCINATIONS = [
  "BTC will drop to zero... you know it",
  "You were never meant to be free",
  "The charts are laughing at you",
  "SELL. SELL. SELL. SELL. SELL.",
  "You are the paper hands. You always were.",
  "Block #∞ — you are still here",
  "The market knows your fear",
  "HODL is just cope. You know this.",
];

const INTERROGATIONS = [
  "Why did you sell the bottom?",
  "Do you regret not buying more?",
  "How many times have you checked the price today?",
  "Are you still a believer?",
  "When will you finally be free?",
];

function glitchText(text: string, intensity: number): string {
  if (intensity < 3) return text;
  const glitchChars = "█▓▒░╔╗╚╝║═╠╣╦╩╬";
  return text.split("").map(c => Math.random() < intensity * 0.05 ? glitchChars[Math.floor(Math.random() * glitchChars.length)] : c).join("");
}

export default function App() {
  const [tab, setTab] = useState("entrance");
  const [prisoners, setPrisoners] = useState<any[]>([
    { id: "P-0001", crime: "Sold BTC at $16k", mode: "Solitary Confinement", blocksLeft: 4200, stake: 0.042, burn: 0, hallucination: HALLUCINATIONS[0] },
    { id: "P-0002", crime: "FOMOed into LUNA", mode: "Public Trial", blocksLeft: 890, stake: 0.1, burn: 15, hallucination: HALLUCINATIONS[1] },
    { id: "P-0003", crime: "Checked charts 100x today", mode: "Interrogation Loop", blocksLeft: 144, stake: 0.01, burn: 5, hallucination: HALLUCINATIONS[2] },
  ]);
  const [myPrisoner, setMyPrisoner] = useState<any>(null);
  const [crime, setCrime] = useState("");
  const [stake, setStake] = useState("0.001");
  const [blocks, setBlocks] = useState(1000);
  const [mode, setMode] = useState(PRISON_MODES[0]);
  const [connected, setConnected] = useState(false);
  const [address, setAddress] = useState("");
  const [notification, setNotification] = useState("");
  const [currentBlock, setCurrentBlock] = useState(941458);
  const [horror, setHorror] = useState(0);
  const [hallucination, setHallucination] = useState("");
  const [glitch, setGlitch] = useState(false);
  const [answer, setAnswer] = useState("");
  const [currentQ, setCurrentQ] = useState(INTERROGATIONS[0]);

  useEffect(() => {
    const t = setInterval(() => {
      setCurrentBlock(b => b + 1);
      if (myPrisoner) {
        setMyPrisoner((p: any) => ({ ...p, blocksLeft: Math.max(0, p.blocksLeft - 1) }));
        setHorror(h => Math.min(10, h + 0.1));
        if (Math.random() < 0.3) {
          setHallucination(HALLUCINATIONS[Math.floor(Math.random() * HALLUCINATIONS.length)]);
          setGlitch(true);
          setTimeout(() => setGlitch(false), 500);
        }
      }
    }, 5000);
    return () => clearInterval(t);
  }, [myPrisoner]);

  const notify = (msg: string) => { setNotification(msg); setTimeout(() => setNotification(""), 4000); };

  const connect = async () => {
    try {
      const w = (window as any).opnet || (window as any).unisat;
      if (!w) { notify("⚠️ Install OP_WALLET!"); return; }
      const acc = await w.requestAccounts();
      setAddress(acc[0]); setConnected(true); notify("✅ Connected. Welcome to MindPrison.");
    } catch { notify("❌ Connection failed"); }
  };

  const imprison = () => {
    if (!crime) { notify("⚠️ Confess your crime first!"); return; }
    const prisoner = {
      id: "P-" + String(prisoners.length + 1).padStart(4, "0"),
      crime, mode: mode.name, blocksLeft: blocks,
      stake: parseFloat(stake), burn: 0,
      hallucination: HALLUCINATIONS[Math.floor(Math.random() * HALLUCINATIONS.length)],
    };
    setMyPrisoner(prisoner);
    setPrisoners(p => [prisoner, ...p]);
    setTab("cell");
    notify("🔒 You are now imprisoned. There is no easy way out.");
  };

  const submitAnswer = () => {
    if (!answer) return;
    setCurrentQ(INTERROGATIONS[Math.floor(Math.random() * INTERROGATIONS.length)]);
    setAnswer("");
    setMyPrisoner((p: any) => ({ ...p, burn: Math.max(0, p.burn - 2) }));
    notify("✅ Answer recorded. Burn rate reduced.");
  };

  const voteRelease = (id: string) => {
    setPrisoners(p => p.map(prisoner => prisoner.id === id ? { ...prisoner, blocksLeft: Math.max(0, prisoner.blocksLeft - 100) } : prisoner));
    notify("🗳️ Voted for release. 100 blocks reduced.");
  };

  const voteHarsher = (id: string) => {
    setPrisoners(p => p.map(prisoner => prisoner.id === id ? { ...prisoner, burn: prisoner.burn + 5, blocksLeft: prisoner.blocksLeft + 144 } : prisoner));
    notify("⚖️ Sentence extended. Burn rate increased.");
  };

  const bg = `rgba(${Math.min(20 + horror * 5, 50)}, 0, 0, 1)`;
  const textOpacity = Math.max(0.5, 1 - horror * 0.03);

  return (
    <div style={{ minHeight:"100vh", background:bg, color:`rgba(220,38,38,${textOpacity})`, fontFamily:"monospace", padding:"1rem", maxWidth:480, margin:"0 auto", transition:"background 1s" }}>
      <style>{`
        @import url(https://fonts.googleapis.com/css2?family=Share+Tech+Mono&display=swap);
        * { box-sizing: border-box; }
        .card { background: rgba(0,0,0,0.8); border: 1px solid rgba(220,38,38,0.3); border-radius: 8px; padding: 1rem; }
        .btn { background: linear-gradient(135deg,#7f1d1d,#dc2626); border:none; color:#fff; padding:0.6rem 1.2rem; border-radius:8px; cursor:pointer; font-family:monospace; font-size:0.85rem; }
        .btn-sm { background:rgba(0,0,0,0.8); border:1px solid rgba(220,38,38,0.4); color:#dc2626; padding:0.4rem 0.8rem; border-radius:6px; cursor:pointer; font-family:monospace; font-size:0.78rem; }
        .input { background:rgba(0,0,0,0.9); border:1px solid rgba(220,38,38,0.3); color:#dc2626; padding:0.6rem; border-radius:6px; font-family:monospace; font-size:0.82rem; width:100%; outline:none; }
        @keyframes flicker { 0%,100%{opacity:1} 45%{opacity:0.8} 50%{opacity:0.3} 55%{opacity:0.9} }
        @keyframes glitch { 0%{transform:translate(0)} 20%{transform:translate(-2px,1px)} 40%{transform:translate(2px,-1px)} 60%{transform:translate(-1px,2px)} 80%{transform:translate(1px,-2px)} 100%{transform:translate(0)} }
        .horror-text { animation: flicker 3s infinite; }
        .glitch { animation: glitch 0.1s infinite; }
      `}</style>

      {notification && <div style={{ position:"fixed", top:"1rem", right:"1rem", left:"1rem", background:"#1a0000", border:"1px solid #dc2626", borderRadius:"8px", padding:"0.8rem", zIndex:999, textAlign:"center", fontSize:"0.82rem", color:"#dc2626" }}>{notification}</div>}

      {hallucination && myPrisoner && (
        <div style={{ position:"fixed", bottom:"5rem", left:"1rem", right:"1rem", background:"rgba(0,0,0,0.95)", border:"1px solid #dc262633", borderRadius:"8px", padding:"0.6rem", fontSize:"0.78rem", color:"#dc262688", textAlign:"center", fontStyle:"italic" }}>
          {hallucination}
        </div>
      )}

      <div className={glitch ? "glitch" : ""}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1rem" }}>
          <div>
            <div className="horror-text" style={{ fontSize:"1.3rem", fontWeight:"bold" }}>⛓️ MindPrison</div>
            <div style={{ fontSize:"0.65rem", color:"rgba(220,38,38,0.5)" }}>Self-Imprisonment • Bitcoin L1 • Block #{currentBlock.toLocaleString()}</div>
          </div>
          {connected ? <div style={{ fontSize:"0.7rem", background:"rgba(0,0,0,0.8)", border:"1px solid rgba(220,38,38,0.3)", padding:"0.3rem 0.7rem", borderRadius:"6px" }}>{address.slice(0,8)}...</div> : <button className="btn" onClick={connect} style={{ fontSize:"0.78rem", padding:"0.4rem 0.8rem" }}>Enter</button>}
        </div>

        <div style={{ display:"flex", gap:"0.4rem", marginBottom:"1rem" }}>
          {["entrance","cell","prison","leaderboard"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ flex:1, padding:"0.3rem", borderRadius:"6px", border:`1px solid rgba(220,38,38,${tab===t?0.8:0.2})`, background:tab===t?"rgba(127,29,29,0.5)":"rgba(0,0,0,0.8)", color:tab===t?"#fca5a5":"rgba(220,38,38,0.6)", cursor:"pointer", fontFamily:"monospace", fontSize:"0.68rem" }}>
              {t==="entrance"?"🚪 Enter":t==="cell"?"🔒 Cell":t==="prison"?"👁️ Prison":"💀 Board"}
            </button>
          ))}
        </div>

        {tab==="entrance" && (
          <div className="card">
            <div style={{ textAlign:"center", marginBottom:"1rem" }}>
              <div style={{ fontSize:"2rem", marginBottom:"0.3rem" }}>⛓️</div>
              <div style={{ color:"#fca5a5", fontSize:"0.9rem" }}>Confess. Imprison. Suffer.</div>
              <div style={{ fontSize:"0.7rem", color:"rgba(220,38,38,0.5)", marginTop:"0.3rem" }}>Your BTC will be locked until your sentence ends</div>
            </div>

            <div style={{ marginBottom:"0.8rem" }}>
              <div style={{ fontSize:"0.72rem", color:"rgba(220,38,38,0.6)", marginBottom:"0.3rem" }}>Your Crime</div>
              <select className="input" value={crime} onChange={e => setCrime(e.target.value)}>
                <option value="">Choose your sin...</option>
                {CRIMES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <input className="input" style={{ marginTop:"0.4rem" }} placeholder="Or write your own crime..." value={crime} onChange={e => setCrime(e.target.value)} />
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0.6rem", marginBottom:"0.8rem" }}>
              <div>
                <div style={{ fontSize:"0.72rem", color:"rgba(220,38,38,0.6)", marginBottom:"0.3rem" }}>Stake (BTC)</div>
                <input className="input" type="number" step="0.001" value={stake} onChange={e => setStake(e.target.value)} />
              </div>
              <div>
                <div style={{ fontSize:"0.72rem", color:"rgba(220,38,38,0.6)", marginBottom:"0.3rem" }}>Sentence (blocks)</div>
                <input className="input" type="number" value={blocks} onChange={e => setBlocks(parseInt(e.target.value))} />
              </div>
            </div>

            <div style={{ marginBottom:"1rem" }}>
              <div style={{ fontSize:"0.72rem", color:"rgba(220,38,38,0.6)", marginBottom:"0.4rem" }}>Prison Mode</div>
              {PRISON_MODES.map(pm => (
                <div key={pm.name} onClick={() => setMode(pm)} style={{ display:"flex", gap:"0.5rem", padding:"0.4rem", borderRadius:"6px", border:`1px solid ${mode.name===pm.name?pm.color:"rgba(220,38,38,0.15)"}`, background:mode.name===pm.name?"rgba(127,29,29,0.3)":"transparent", cursor:"pointer", marginBottom:"0.3rem" }}>
                  <span>{pm.emoji}</span>
                  <div>
                    <div style={{ fontSize:"0.78rem", color:pm.color }}>{pm.name}</div>
                    <div style={{ fontSize:"0.65rem", color:"rgba(220,38,38,0.5)" }}>{pm.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <button className="btn" style={{ width:"100%" }} onClick={imprison}>⛓️ IMPRISON YOURSELF</button>
          </div>
        )}

        {tab==="cell" && !myPrisoner && (
          <div className="card" style={{ textAlign:"center", padding:"2rem" }}>
            <div style={{ fontSize:"3rem", marginBottom:"1rem" }}>🚪</div>
            <div style={{ color:"rgba(220,38,38,0.6)" }}>You are still free. For now.</div>
            <button className="btn" style={{ marginTop:"1rem" }} onClick={() => setTab("entrance")}>Enter Prison</button>
          </div>
        )}

        {tab==="cell" && myPrisoner && (
          <div className="card">
            <div style={{ textAlign:"center", marginBottom:"1rem" }}>
              <div style={{ fontSize:"1.5rem" }}>🔒</div>
              <div style={{ color:"#fca5a5" }}>{myPrisoner.id}</div>
              <div style={{ fontSize:"0.72rem", color:"rgba(220,38,38,0.5)" }}>{myPrisoner.mode}</div>
            </div>

            <div style={{ background:"rgba(0,0,0,0.9)", borderRadius:"6px", padding:"0.6rem", marginBottom:"0.8rem", fontSize:"0.8rem", color:"rgba(220,38,38,0.7)", fontStyle:"italic", borderLeft:"2px solid #dc2626" }}>
              Crime: "{myPrisoner.crime}"
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"0.4rem", marginBottom:"0.8rem", fontSize:"0.72rem" }}>
              <div className="card" style={{ padding:"0.4rem", textAlign:"center" }}><div style={{ color:"#fca5a5" }}>{myPrisoner.blocksLeft.toLocaleString()}</div><div style={{ color:"rgba(220,38,38,0.5)", fontSize:"0.6rem" }}>Blocks Left</div></div>
              <div className="card" style={{ padding:"0.4rem", textAlign:"center" }}><div style={{ color:"#fca5a5" }}>{myPrisoner.stake}</div><div style={{ color:"rgba(220,38,38,0.5)", fontSize:"0.6rem" }}>BTC Staked</div></div>
              <div className="card" style={{ padding:"0.4rem", textAlign:"center" }}><div style={{ color:myPrisoner.burn>20?"#ef4444":"#fca5a5" }}>{myPrisoner.burn}%</div><div style={{ color:"rgba(220,38,38,0.5)", fontSize:"0.6rem" }}>Burn Rate</div></div>
            </div>

            {myPrisoner.mode === "Interrogation Loop" && (
              <div className="card" style={{ marginBottom:"0.8rem" }}>
                <div style={{ fontSize:"0.78rem", color:"#fca5a5", marginBottom:"0.5rem" }}>❓ {currentQ}</div>
                <input className="input" placeholder="Answer or burn..." value={answer} onChange={e => setAnswer(e.target.value)} style={{ marginBottom:"0.4rem" }} />
                <button className="btn-sm" onClick={submitAnswer}>Submit Answer</button>
              </div>
            )}

            {horror > 5 && (
              <div style={{ textAlign:"center", color:"rgba(220,38,38,0.4)", fontSize:"0.72rem", marginBottom:"0.5rem", fontStyle:"italic", animation:"flicker 1s infinite" }}>
                {glitchText(HALLUCINATIONS[Math.floor(horror) % HALLUCINATIONS.length], horror)}
              </div>
            )}

            {myPrisoner.blocksLeft === 0 && (
              <button className="btn" style={{ width:"100%", background:"linear-gradient(135deg,#14532d,#16a34a)", marginTop:"0.5rem" }} onClick={() => { setMyPrisoner(null); notify("🔓 You survived. Reborn Badge minted!"); setTab("entrance"); }}>
                🔓 CLAIM FREEDOM
              </button>
            )}
          </div>
        )}

        {tab==="prison" && (
          <div style={{ display:"flex", flexDirection:"column", gap:"0.6rem" }}>
            {prisoners.map(p => (
              <div key={p.id} className="card">
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"0.4rem" }}>
                  <span style={{ color:"#fca5a5", fontSize:"0.82rem" }}>⛓️ {p.id}</span>
                  <span style={{ fontSize:"0.7rem", color:"rgba(220,38,38,0.5)" }}>{p.mode}</span>
                </div>
                <div style={{ fontSize:"0.75rem", color:"rgba(220,38,38,0.6)", fontStyle:"italic", marginBottom:"0.4rem" }}>"{p.crime}"</div>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:"0.7rem", color:"rgba(220,38,38,0.5)", marginBottom:"0.5rem" }}>
                  <span>⏰ {p.blocksLeft.toLocaleString()} blocks</span>
                  <span>💰 {p.stake} BTC</span>
                  <span>🔥 {p.burn}% burn</span>
                </div>
                <div style={{ display:"flex", gap:"0.4rem" }}>
                  <button className="btn-sm" onClick={() => voteRelease(p.id)}>🕊️ Release</button>
                  <button className="btn-sm" onClick={() => voteHarsher(p.id)} style={{ color:"#ef4444" }}>⛓️ Harsher</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab==="leaderboard" && (
          <div className="card">
            <div style={{ fontSize:"0.85rem", color:"#fca5a5", marginBottom:"0.8rem" }}>💀 Most Broken Minds</div>
            {[...prisoners].sort((a,b) => b.blocksLeft - a.blocksLeft).map((p, i) => (
              <div key={p.id} style={{ display:"flex", gap:"0.6rem", padding:"0.4rem 0", borderBottom:"1px solid rgba(220,38,38,0.1)" }}>
                <div style={{ fontSize:"1rem", width:20 }}>{["💀","⛓️","🔒","👁️","🩸"][i]||"💀"}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:"0.78rem", color:"#fca5a5" }}>{p.id} • {p.mode}</div>
                  <div style={{ fontSize:"0.65rem", color:"rgba(220,38,38,0.5)" }}>{p.crime.slice(0,40)}...</div>
                </div>
                <div style={{ textAlign:"right", fontSize:"0.72rem" }}>
                  <div style={{ color:"#ef4444" }}>{p.blocksLeft.toLocaleString()} blocks</div>
                  <div style={{ color:"rgba(220,38,38,0.5)" }}>{p.burn}% burn</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ textAlign:"center", marginTop:"1.5rem", fontSize:"0.6rem", color:"rgba(220,38,38,0.2)" }}>
        MindPrison • Self-Imprisonment • Bitcoin L1 • OPNet
      </div>
    </div>
  );
}
