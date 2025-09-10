const scripts = [
  {
    title: "MKVN: 2898 AD",
    category: "Feature",
    treatment: `
🎬 MKVN: 2898 AD  

=========================================
TREATMENT (Story-Only)
=========================================

Opening Image  
Flames consume a crucified king. His name is Raghnat.  
A voice whispers: “Your death ends this Yuga. But what comes after… will be heavier than power.”  
The image collapses into darkness.  

Fragments of the World  
The year is 2898 AD. India has become a strange blend of living temples, star-machines, and ancient dynasties still clinging to thrones.  

Two queens shape the land:  
- Sunia — luminous, just, beloved by her people.  
- Amelia — fierce, ruthless, obsessed with conquest.  

Between them is Raghnat, a king torn between love and loyalty.  
But the world is unstable: moons bleed, rivers change color, time itself feels fractured.  

The Swap  
In a forest of mirrors, Amelia turns to the Witch. She demands the power to overthrow Sunia without war.  
The Witch performs a ritual — faces shatter, voices twist — and the two queens’ identities are exchanged.  

The Silent Years  
Ten years pass in silence… Amelia rules as false Sunia, Sunia trapped in Amelia’s body, Raghnat uneasy.  
Children forget songs, forests lose color, people stop dreaming.  

The Ritual of Return  
Sunia sacrifices memory and blood in a cave of green fire to reclaim her true self.  

The Betrayal  
At a peace gathering, Amelia stabs Sunia under the silver moon. The Queen of Light is gone.  

The Thirteen Gates  
Raghnat storms Degas, each gate cracking like his soul. By the thirteenth, he is only vengeance.  

The Prophecy Fulfilled  
Raghnat is crucified and burned alive. His last words: “A king does not rule. He serves. If I fall, let truth rise.”  

The Collapse of All Things  
Pricley collapses, Degas floods, Amelia stands alone, tsunami rises.  

Final Image  
Darkness. A child whispers: “The Yuga is over. The next one is ours to build.”  
Words appear: MKVN: 4898 AD — Coming Soon  
    `,
    scenes: `
=========================================
SCENE-BY-SCENE BREAKDOWN
=========================================

ACT I — The Prophecy Fractures  
1. Prologue — Raghnat crucified in flames.  
2. The Fractured World — India 2898 AD, temples + flickering skies.  
3. The Two Queens — Sunia teaches compassion; Amelia teaches conquest.  
4. Raghnat’s Conflict — torn between them.  
5. The Witch’s Forest — Amelia bargains.  
6. The Swap Ritual — surreal exchange.  

ACT II — Ten Shadowed Years  
7. False Queen’s Rule — Amelia as Sunia rules Pricley.  
8. Hidden Queen’s Survival — Sunia (as Amelia) teaches in secret.  
9. Raghnat’s Emptiness — uneasy peace.  
10. Montage of Decay — stars flicker, forests lose color.  
11. Ritual of Return — Sunia regains her self.  
12. The Peace Gathering — both queens meet.  
13. The Assassination — Amelia strikes.  

ACT III — The Collapse of the Yuga  
14. Raghnat’s Fury — dons blackened armor.  
15. The First Gate — battle at Degas.  
16. Gates of Fire and Flood — surreal gates.  
17. Villages in Ruin — innocents suffer.  
18. The Thirteenth Gate — Raghnat alone.  
19. The Crucifixion — Raghnat burned alive.  
20. Collapse of All Things — earthquakes, floods.  
21. Seeds of Renewal — children plant seeds.  
22. Final Whisper — child’s voice.  
23. Teaser — MKVN: 4898 AD — Coming Soon.  
    `,
    prompts: `
=========================================
SCREENPLAY-WRITING PROMPTS (AI)
=========================================

ACT I — The Prophecy Fractures  
1. Prologue (Crucifixion) → Raghnat crucified, prophecy spoken.  
2. The Fractured World → India 2898 AD, unstable skies.  
3. The Two Queens → Sunia teaches compassion, Amelia ambition.  
4. Raghnat’s Conflict → torn between queens.  
5. The Witch’s Forest → Amelia bargains.  
6. The Swap Ritual → surreal mirror ritual.  

ACT II — Ten Shadowed Years  
7. False Queen’s Rule → Amelia (as Sunia) rules.  
8. Hidden Queen’s Survival → Sunia (as Amelia) teaches.  
9. Raghnat’s Emptiness → uneasy peace.  
10. Montage of Decay → years of decline.  
11. Ritual of Return → Sunia regains self.  
12. The Peace Gathering → fragile hope.  
13. The Assassination → Amelia kills Sunia.  

ACT III — The Collapse of the Yuga  
14. Raghnat’s Fury → declares war.  
15. The First Gate → surreal battle.  
16. Gates of Fire and Flood → symbolic trials.  
17. Villages in Ruin → innocents suffer.  
18. The Thirteenth Gate → Raghnat alone.  
19. The Crucifixion → final sacrifice.  
20. Collapse of All Things → Yuga ends.  
21. Seeds of Renewal → lotus blooms.  
22. Final Whisper → child’s voice.  
23. Teaser → MKVN: 4898 AD — Coming Soon.  
    `
  }
];

function renderScripts() {
  const section = document.getElementById("scripts");
  const lists = section.getElementsByTagName("ul");

  scripts.forEach(script => {
    const li = document.createElement("li");
    const link = document.createElement("a");
    link.href = "#";
    link.textContent = script.title;
    link.addEventListener("click", (e) => {
      e.preventDefault();
      viewScriptTabs(script);
    });
    li.appendChild(link);

    if (script.category === "Feature") lists[1].appendChild(li);
    else if (script.category === "Animation") lists[2].appendChild(li);
    else lists[0].appendChild(li);
  });
}

function viewScriptTabs(script) {
  // Remove old overlay if open
  const oldOverlay = document.getElementById("overlay");
  if (oldOverlay) oldOverlay.remove();

  // Overlay
  const overlay = document.createElement("div");
  overlay.id = "overlay";
  Object.assign(overlay.style, {
    position: "fixed",
    top: "0",
    left: "0",
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.7)",
    zIndex: 999
  });

  // Viewer
  const viewer = document.createElement("div");
  viewer.id = "script-viewer";
  Object.assign(viewer.style, {
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "85%",
    maxWidth: "900px",
    height: "80%",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
    display: "flex",
    flexDirection: "column",
    zIndex: 1000
  });

  // Close button
  const close = document.createElement("button");
  close.textContent = "×";
  Object.assign(close.style, {
    position: "absolute",
    top: "10px",
    right: "15px",
    background: "#ff3300",
    color: "#fff",
    border: "none",
    borderRadius: "50%",
    width: "35px",
    height: "35px",
    fontSize: "20px",
    cursor: "pointer",
    boxShadow: "0 2px 6px rgba(0,0,0,0.2)"
  });
  close.addEventListener("click", () => overlay.remove());

  // Title
  const h2 = document.createElement("h2");
  h2.textContent = script.title;
  Object.assign(h2.style, {
    textAlign: "center",
    color: "#ff6600",
    margin: "20px 0 10px"
  });

  // Tabs
  const tabContainer = document.createElement("div");
  Object.assign(tabContainer.style, {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    marginBottom: "10px"
  });

  const tabs = ["Treatment", "Scenes", "Prompts"];
  const contents = [script.treatment, script.scenes, script.prompts];
  let activeIndex = 0;

  const contentBox = document.createElement("div");
  Object.assign(contentBox.style, {
    flex: "1",
    overflowY: "auto",
    padding: "20px",
    fontFamily: "monospace",
    whiteSpace: "pre-wrap",
    fontSize: "14px",
    lineHeight: "1.6"
  });
  contentBox.textContent = contents[0];

  tabs.forEach((tabName, index) => {
    const btn = document.createElement("button");
    btn.textContent = tabName;
    Object.assign(btn.style, {
      padding: "8px 16px",
      border: "1px solid #ccc",
      background: index === activeIndex ? "#ff6600" : "#eee",
      color: index === activeIndex ? "#fff" : "#333",
      cursor: "pointer",
      borderRadius: "6px"
    });
    btn.addEventListener("click", () => {
      activeIndex = index;
      contentBox.textContent = contents[index];
      Array.from(tabContainer.children).forEach((b, i) => {
        b.style.background = i === activeIndex ? "#ff6600" : "#eee";
        b.style.color = i === activeIndex ? "#fff" : "#333";
      });
    });
    tabContainer.appendChild(btn);
  });

  // Assemble
  viewer.appendChild(close);
  viewer.appendChild(h2);
  viewer.appendChild(tabContainer);
  viewer.appendChild(contentBox);
  overlay.appendChild(viewer);
  document.body.appendChild(overlay);
}

window.onload = renderScripts;