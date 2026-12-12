"use client";

import { useState } from "react";

type Section = "Workspace" | "Projects" | "Game Center" | "Engines" | "Vault" | "Connections";
const sections: Section[] = ["Workspace", "Projects", "Game Center", "Engines", "Vault", "Connections"];
const games = [
  {name:"Node Runner",route:"/games/node-runner"},
  {name:"Value Split",route:"/games/node-runner/app/games/value-split"},
  {name:"School Node",route:"/games/node-runner/app/games/value-split/app/games/school-node"}
];
export default function Home() {
  const [section,setSection]=useState<Section>("Workspace");
  const [menu,setMenu]=useState(false);
  const [note,setNote]=useState("");
  function go(s:Section){setSection(s);setMenu(false)}
  return <main className="dcf">
    <header className="bar">
      <button className="icon" aria-label="Open navigation" aria-expanded={menu} aria-controls="dcf-nav" onClick={()=>setMenu(!menu)}>☰</button>
      <div className="brand"><span className="mark">D</span><strong>DCF Sandbox</strong></div>
      <span className="status">PREVIEW</span>
    </header>
    {menu && <><button className="backdrop" aria-label="Close navigation" onClick={()=>setMenu(false)}/><nav id="dcf-nav" className="drawer" aria-label="Workspace navigation">
      <div className="drawer-head"><strong>Workspace</strong><button className="icon" onClick={()=>setMenu(false)} aria-label="Close navigation">×</button></div>
      {sections.map(s=><button key={s} className={section===s?"selected":""} aria-current={section===s?"page":undefined} onClick={()=>go(s)}>{s}<span>›</span></button>)}
    </nav></>}
    <div className="body">
      <aside className="desktop" aria-label="Workspace navigation">{sections.map(s=><button key={s} className={section===s?"selected":""} aria-current={section===s?"page":undefined} onClick={()=>go(s)}>{s}<span>›</span></button>)}</aside>
      <section className="content">
        {section==="Workspace"?<><div className="hero"><p>FOUNDER WORKSPACE</p><h1>Build in the Sandbox. Ship to the world.</h1></div><div className="metrics">{["Projects","Builds","Credits","Uptime"].map(x=><div key={x}><small>{x}</small><strong>—</strong></div>)}</div><p className="muted">Live metrics will appear when the original workspace is connected.</p><h2>Workspace</h2><div className="links">{sections.slice(1).map(s=><button key={s} onClick={()=>go(s)}>{s}<span>›</span></button>)}</div></>:section==="Game Center"?<><h1>Game Center</h1><p className="muted">Existing development routes. Gameplay, controls, performance and persistence still require verification before release.</p><div className="links">{games.map(g=><a key={g.name} href={g.route}><div><strong>{g.name}</strong><small>Development test • not certified</small></div><span>›</span></a>)}</div></>:<><h1>{section}</h1><p className="muted">{section==="Connections"?"Repository and hosting integrations belong here, not in the main header. No provider credentials are connected to this preview.":"Awaiting integration with the original DCF workspace. Existing data and engines have not been replaced."}</p></>}
        <div className="note"><label htmlFor="note">Temporary workspace note</label><textarea id="note" placeholder="What are we building?" value={note} onChange={e=>setNote(e.target.value)} rows={2}/><div className="note-foot"><small>Session only · not saved</small><button onClick={()=>setNote("")}>Clear</button></div></div>
      </section>
    </div>
    <style jsx global>{`
      html,body{margin:0!important;padding:0!important;background:#08090b!important;color:#f3f4f6!important;min-width:0;max-width:100%;} 
      .dcf,.dcf *{box-sizing:border-box}.dcf{min-height:100dvh;background:radial-gradient(ellipse 65% 230px at 50% 0%,#24252a 0%,#08090b 95%);font-family:Arial,sans-serif;color:#f3f4f6}
      .dcf button,.dcf a{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation}.dcf button:focus-visible,.dcf a:focus-visible,.dcf textarea:focus-visible{outline:2px solid #fff;outline-offset:3px}
      .dcf .bar{display:flex;align-items:center;gap:10px;min-height:60px;padding:8px clamp(10px,3vw,28px);border-bottom:1px solid #303136;position:sticky;top:0;z-index:5;background:#101114}
      .dcf .brand{display:flex;gap:8px;align-items:center;min-width:0;flex:1;white-space:nowrap}.dcf .brand strong{font-size:clamp(13px,3.7vw,18px)}.dcf .mark{display:grid;place-items:center;width:27px;height:27px;flex:none;background:#26272c;border:1px solid #505158;border-radius:8px;font-weight:700}
      .dcf .status{font-size:10px;border:1px solid #56575d;padding:5px 7px;border-radius:20px;color:#d1d5db;white-space:nowrap}
      .dcf .icon{border:1px solid #393b40;background:transparent;border-radius:9px;min-height:44px;min-width:44px;padding:5px;font-size:20px;flex:none}
      .dcf .body{display:flex;max-width:1120px;margin:auto;min-width:0}.dcf .desktop{width:220px;flex:none;padding:20px 10px;display:none}.dcf .content{min-width:0;width:100%;padding:clamp(12px,3vw,30px);max-width:900px;margin:0 auto}
      .dcf .hero{padding:clamp(18px,4vw,34px);border:1px solid #3b3c42;border-radius:17px;background:#141519}.dcf h1{font-size:clamp(23px,5vw,36px);line-height:1.2;letter-spacing:-.04em;margin:0 0 12px;overflow-wrap:anywhere}.dcf .hero h1{margin:0}.dcf .hero p{font-size:10px;letter-spacing:.13em;color:#b7b8bd;margin:0 0 10px}.dcf h2{font-size:16px;margin:25px 0 10px}.dcf .muted,.dcf small{font-size:12px;color:#b3b5bd;line-height:1.55}.dcf .metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:12px}.dcf .metrics>div{border:1px solid #35363b;border-radius:11px;padding:10px;min-width:0;background:#101114}.dcf .metrics small{display:block;overflow-wrap:anywhere}.dcf .metrics strong{font-size:22px;display:block;margin-top:6px}
      .dcf .links{border:1px solid #35363b;border-radius:13px;overflow:hidden}.dcf .links button,.dcf .links a,.dcf nav>button,.dcf .desktop button{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:49px;padding:13px 15px;text-align:left;border:0;border-bottom:1px solid #303136;background:transparent;text-decoration:none}.dcf .links :last-child{border-bottom:0}.dcf .links a small{display:block}.dcf .selected{background:#24262b!important;border-radius:8px}.dcf .note{margin-top:24px;border:1px solid #3b3c42;border-radius:14px;background:#101114;padding:14px}.dcf .note label{font-size:12px;color:#d1d5db}.dcf textarea{display:block;width:100%;background:transparent;color:white;border:0;padding:12px 0;font:inherit;resize:vertical;min-height:55px}.dcf .note-foot{display:flex;align-items:center;justify-content:space-between;gap:12px}.dcf .note-foot button{background:#25262b;border:1px solid #45464c;border-radius:8px;min-height:44px;padding:8px 13px}.dcf .drawer{position:fixed;z-index:10;inset:60px auto 0 0;width:min(300px,85vw);padding:14px;background:#111216;border-right:1px solid #3b3c42;overflow:auto}.dcf .backdrop{position:fixed;inset:60px 0 0;border:0;background:#0009;z-index:9}.dcf .drawer-head{display:flex;align-items:center;justify-content:space-between;padding:0 0 10px}.dcf .desktop button{margin-bottom:4px}
      @media(min-width:850px){.dcf .desktop{display:block}.dcf .bar>.icon{display:none}.dcf .drawer,.dcf .backdrop{display:none}}@media(max-width:380px){.dcf .metrics{grid-template-columns:repeat(2,minmax(0,1fr))}.dcf .bar{gap:7px}}
    `}</style>
  </main>
}
