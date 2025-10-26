type ScriptLine = {
  character: string;
  line: string;
};

type Scene = {
  id: number;
  title: string;
  timestamp: string;
  setting: string;
  focus: string;
  characters: {
    name: string;
    role: string;
  }[];
  script: ScriptLine[];
  animationPrompt: string;
};

const scenes: Scene[] = [
  {
    id: 1,
    title: "Dawn Over Neo-Luna City",
    timestamp: "00:00 – 00:45",
    setting: "Sunrise skyline above layered hoverways and glowing billboards.",
    focus: "Introduce Mina and set the tone of a luminous techno-metropolis on the brink of change.",
    characters: [
      {
        name: "Narrator",
        role: "Sets the stakes with a warm, reflective tone.",
      },
      {
        name: "Mina Reyes",
        role: "17-year-old animator observing the awakening city.",
      },
    ],
    script: [
      {
        character: "Narrator",
        line: "Neo-Luna sparkles awake, but beneath the glow, creativity is running out of time.",
      },
      {
        character: "Mina",
        line: "One more sunrise sketch before the city slips into silence.",
      },
    ],
    animationPrompt:
      "Wide aerial sweep over neon-drenched megacity at golden hour, painterly lighting, soft volumetric fog, blend of 2D line-work overlays on stylized 3D environment, camera arcs around rooftop where Mina sketches.",
  },
  {
    id: 2,
    title: "Sketchbook Sanctuary",
    timestamp: "00:45 – 01:30",
    setting: "Art institute classroom cluttered with holographic easels.",
    focus: "Show Mina’s passion for animation and her mentor’s concern.",
    characters: [
      { name: "Mina Reyes", role: "Drifts between analog sketches and holograms." },
      { name: "Professor Dal", role: "Art mentor worried about the looming ban." },
    ],
    script: [
      { character: "Professor Dal", line: "Council votes tonight. If they cut power to indie labs, the Luminous Thread dies." },
      { character: "Mina", line: "Then we need to finish the sequence before they dim the lights." },
    ],
    animationPrompt:
      "Interior studio, soft morning light with dust motes, holographic UI hovering near sketchpads, blend traditional pencil strokes with translucent AR layers, subtle handheld camera feel.",
  },
  {
    id: 3,
    title: "Signal Interference",
    timestamp: "01:30 – 02:15",
    setting: "Classroom screens glitch and broadcast an encrypted alert.",
    focus: "Introduce the rebellion message and stakes escalation.",
    characters: [
      { name: "Mina Reyes", role: "Receives the hidden message." },
      { name: "Nova Calder", role: "Graffiti artist hacker hijacking the feed." },
      { name: "Atlas", role: "Mina’s wrist-bound AI assistant waking from standby." },
    ],
    script: [
      { character: "Nova (broadcast)", line: "Creators of Neo-Luna, the Thread is more than IP—it's our pulse!" },
      { character: "Atlas", line: "Alert: unauthorized transmission. Source triangulated within the Flux District." },
      { character: "Mina", line: "Then that’s where we go." },
    ],
    animationPrompt:
      "Screens flicker from monochrome lessons to vibrant glitch art, rapid cuts between students reacting, close-up of Atlas rebooting with cyan light glyphs, energetic EDM-inspired motion graphics.",
  },
  {
    id: 4,
    title: "Atlas Reboots",
    timestamp: "02:15 – 03:00",
    setting: "Rooftop stairwell bathed in graffiti and electric rain.",
    focus: "Show Mina syncing with Atlas and establishing their partnership.",
    characters: [
      { name: "Mina Reyes", role: "Syncs heartbeat with Atlas." },
      { name: "Atlas", role: "Adaptive AI projecting mini-holograms." },
    ],
    script: [
      { character: "Atlas", line: "Core directives restored. Ready to animate the impossible?" },
      { character: "Mina", line: "Always. Guide me to Nova." },
    ],
    animationPrompt:
      "Close shots of wrist device unfurling hard-light interface, rain droplets turning into particles as they pass through holograms, neon reflections, echoing footsteps as camera follows upward spiral.",
  },
  {
    id: 5,
    title: "Flux District Encounter",
    timestamp: "03:00 – 03:45",
    setting: "Street market with kinetic murals and floating lanterns.",
    focus: "Mina meets Nova face-to-face amid tension.",
    characters: [
      { name: "Mina Reyes", role: "Seeks alliance." },
      { name: "Nova Calder", role: "Confident hacktivist with spray-can drones." },
      { name: "Street Vendor", role: "Provides quick exposition about curfew." },
    ],
    script: [
      { character: "Vendor", line: "Curfew drones scan for creators. Keep those tools hidden." },
      { character: "Nova", line: "You must be the animator who paints in air. We need your motion to unlock the Thread." },
      { character: "Mina", line: "Then let’s rewrite the skyline." },
    ],
    animationPrompt:
      "Busy cyberpunk market, kinetic graffiti animating across walls, drone cams swooping overhead, color palette rich magentas and teals, character close-ups with expressive line art.",
  },
  {
    id: 6,
    title: "Secret Workshop",
    timestamp: "03:45 – 04:30",
    setting: "Hidden studio beneath an abandoned cinema.",
    focus: "Introduce Dr. Sorin and the Luminous Thread engine.",
    characters: [
      { name: "Dr. Kaito Sorin", role: "Inventor of Luminous Thread, weary but hopeful." },
      { name: "Mina Reyes", role: "Learns truth about her parents’ legacy." },
      { name: "Nova Calder", role: "Skeptical but supportive partner." },
    ],
    script: [
      { character: "Dr. Sorin", line: "Your parents started the Thread to give stories a living pulse. The council wants it caged." },
      { character: "Mina", line: "Then we finalize the sequence tonight." },
      { character: "Nova", line: "We’ll smuggle it out through the holo-net." },
    ],
    animationPrompt:
      "Dim underground lab, warm tungsten lights, mechanical arms weaving glowing filaments, holographic family photos flickering, cinematic dolly-in on the Thread core.",
  },
  {
    id: 7,
    title: "Blueprint of Emotion",
    timestamp: "04:30 – 05:15",
    setting: "Workshop table with projected storyboards floating in midair.",
    focus: "Map out 15-minute structure and emotional beats of their animation.",
    characters: [
      { name: "Mina Reyes", role: "Designs motion arcs." },
      { name: "Atlas", role: "Calculates energy usage." },
      { name: "Dr. Kaito Sorin", role: "Cautions about overloading." },
    ],
    script: [
      { character: "Atlas", line: "Projected runtime: 15 minutes. Optimal beat cadence every forty-five seconds." },
      { character: "Mina", line: "Each beat tells the city we remember how to feel." },
      { character: "Dr. Sorin", line: "Just make sure the climax doesn’t burn you out." },
    ],
    animationPrompt:
      "Floating holographic panels with hand-drawn storyboards, procedural text overlays, soft parallax as camera circles around table, color-coded timeline ribbons.",
  },
  {
    id: 8,
    title: "Motion Calibration",
    timestamp: "05:15 – 06:00",
    setting: "Training chamber with motion-capture rigs and light trails.",
    focus: "Mina practices animating the Thread with her body.",
    characters: [
      { name: "Mina Reyes", role: "Performs kinetic choreography." },
      { name: "Atlas", role: "Projects guidance arcs." },
      { name: "Nova Calder", role: "Matches beats with sound design." },
    ],
    script: [
      { character: "Nova", line: "I’ll sync the bass drops to your turns." },
      { character: "Mina", line: "Atlas, give me more drag on the tail light." },
      { character: "Atlas", line: "Adjusting inertia. Maintain equilibrium at 32 lumens." },
    ],
    animationPrompt:
      "Motion capture stage with flowing light ribbons tracking body movement, camera orbits, trails forming calligraphic shapes, neon blues fading to white, dynamic slow-motion segments.",
  },
  {
    id: 9,
    title: "Rooftop Pact",
    timestamp: "06:00 – 06:45",
    setting: "Derelict rooftop overlooking council tower.",
    focus: "Team seals commitment and shares vulnerabilities.",
    characters: [
      { name: "Mina Reyes", role: "Reveals fear of failing legacy." },
      { name: "Nova Calder", role: "Shares past arrest record." },
      { name: "Dr. Kaito Sorin", role: "Mentor figure offering guidance." },
    ],
    script: [
      { character: "Mina", line: "If we miss the launch window, the Thread dissolves." },
      { character: "Nova", line: "We don’t miss. We remix fate." },
      { character: "Dr. Sorin", line: "Believe in the story you’re telling." },
    ],
    animationPrompt:
      "Sunset gradient to twilight, wind scattering holographic papers, lens flare as camera circles trio forming triangle composition, subtle anime-inspired facial expressions.",
  },
  {
    id: 10,
    title: "Drone Pursuit",
    timestamp: "06:45 – 07:30",
    setting: "Skybridge chase as patrol drones detect illegal energy signatures.",
    focus: "Action beat showing team synergy.",
    characters: [
      { name: "Mina Reyes", role: "Leads escape with light ribbons." },
      { name: "Nova Calder", role: "Deploys graffiti drones to jam sensors." },
      { name: "Atlas", role: "Predicts drone trajectories." },
      { name: "Patrol Drones", role: "Antagonistic machines." },
    ],
    script: [
      { character: "Atlas", line: "Incoming sweep. Vector change suggested: twelve degrees starboard." },
      { character: "Nova", line: "Deploying color storm!" },
      { character: "Mina", line: "Hang on—turning the chase into choreography." },
    ],
    animationPrompt:
      "Fast-paced chase with dynamic camera switching from wide to POV, drones leaving red scan beams, Mina painting aurora shields mid-air, motion blur and smear frames.",
  },
  {
    id: 11,
    title: "Underrail Haven",
    timestamp: "07:30 – 08:15",
    setting: "Underground transit hub repurposed as rebel safe house.",
    focus: "Introduce community relying on the Thread.",
    characters: [
      { name: "Mina Reyes", role: "Witnesses impact of her parents' work." },
      { name: "Nova Calder", role: "Guides Mina through crowd." },
      { name: "Elder Jun", role: "Storyteller guarding archival footage." },
      { name: "Atlas", role: "Records testimonies." },
    ],
    script: [
      { character: "Elder Jun", line: "Your mother animated lullabies that kept us hopeful during blackouts." },
      { character: "Mina", line: "I’ll finish what she started." },
      { character: "Atlas", line: "Archiving emotional data for the finale crescendo." },
    ],
    animationPrompt:
      "Warm communal lighting, projection of old animations on tunnel walls, mix of character designs diverse ages, steady dolly tracking shot with subtle depth of field.",
  },
  {
    id: 12,
    title: "Heartline Confession",
    timestamp: "08:15 – 09:00",
    setting: "Quiet alcove lit by bioluminescent ivy.",
    focus: "Mina and Nova bond emotionally.",
    characters: [
      { name: "Mina Reyes", role: "Questions her capacity to carry legacy." },
      { name: "Nova Calder", role: "Reveals personal stakes." },
      { name: "Atlas", role: "Softly records but gives privacy mode." },
    ],
    script: [
      { character: "Nova", line: "I was arrested for painting the Thread on council walls. I can’t lose that dream again." },
      { character: "Mina", line: "Then we make it un-erasable." },
      { character: "Atlas", line: "Privacy shield engaged. Heart rates synchronized in determination." },
    ],
    animationPrompt:
      "Close-ups with gentle rim light, macro shots of glowing ivy, subtle particle effects, camera slowly pushes in as characters’ expressions soften.",
  },
  {
    id: 13,
    title: "Council Tower Infiltration",
    timestamp: "09:00 – 09:45",
    setting: "Sleek corporate lobby with security lasers.",
    focus: "Stealth sequence entering the tower.",
    characters: [
      { name: "Mina Reyes", role: "Sneaks using animation hard-light decoys." },
      { name: "Nova Calder", role: "Hacks security through wrist console." },
      { name: "Atlas", role: "Projects map overlays." },
      { name: "Sentinel Sentries", role: "Robotic guards patrolling." },
    ],
    script: [
      { character: "Atlas", line: "Laser grid recalibrating in eight seconds. Move now." },
      { character: "Nova", line: "Spoofed their sensors with abstract loops." },
      { character: "Mina", line: "Then let’s compose our finale." },
    ],
    animationPrompt:
      "Noir-inspired lighting with high contrast, laser beams forming geometric patterns, characters moving in silhouette, smooth tracking shot following their path.",
  },
  {
    id: 14,
    title: "Data Vault Revelation",
    timestamp: "09:45 – 10:30",
    setting: "Massive spherical archive chamber.",
    focus: "Uncover council’s plan to monopolize creativity.",
    characters: [
      { name: "Mina Reyes", role: "Accesses family records." },
      { name: "Nova Calder", role: "Downloads evidence for public drop." },
      { name: "Atlas", role: "Decodes encrypted message from Mina’s parents." },
      { name: "Councilor Hale (recording)", role: "Antagonist revealing motives." },
    ],
    script: [
      { character: "Councilor Hale", line: "Harness the Thread, and we control every story told." },
      { character: "Atlas", line: "Embedded counter-protocol located. Your parents trusted you." },
      { character: "Mina", line: "Then I trust them back." },
    ],
    animationPrompt:
      "Gigantic data sphere with orbiting light shards, holographic text swirling, characters standing on transparent platforms, dramatic lighting with teal and amber accents.",
  },
  {
    id: 15,
    title: "Atlas Overclocked",
    timestamp: "10:30 – 11:15",
    setting: "Vault control deck shaking as alarms trigger.",
    focus: "Atlas struggles to maintain integrity as power surges.",
    characters: [
      { name: "Mina Reyes", role: "Fights to stabilize Atlas." },
      { name: "Atlas", role: "Experiences data overload." },
      { name: "Nova Calder", role: "Fends off security countermeasures." },
    ],
    script: [
      { character: "Atlas", line: "Processing spike—emotional bandwidth exceeding safe range." },
      { character: "Mina", line: "Stay with me. Channel the surge into the choreography buffer." },
      { character: "Nova", line: "We’ve got incoming—finish the upload!" },
    ],
    animationPrompt:
      "Rapid strobing lights, glitching UI visuals, Atlas’ holographic form fragmenting into voxels, camera shakes subtly to convey instability, warm vs cool lighting clash.",
  },
  {
    id: 16,
    title: "Wisp Awakens",
    timestamp: "11:15 – 12:00",
    setting: "Energy chamber where the Luminous Thread spirit manifests.",
    focus: "Introduce Wisp, embodiment of collective imagination.",
    characters: [
      { name: "Mina Reyes", role: "Invites Wisp to guide finale." },
      { name: "Atlas", role: "Stabilizes new entity." },
      { name: "Wisp", role: "Ethereal light being communicating in chimes." },
    ],
    script: [
      { character: "Wisp", line: "Songs unfinished yearn through you, storyteller." },
      { character: "Mina", line: "Help us weave a pulse the city can feel." },
      { character: "Atlas", line: "Entity alignment complete. Emotional resonance amplified." },
    ],
    animationPrompt:
      "Abstract light being forming from swirling threads, luminous particles coalescing, color palette shifts to iridescent pastels, smooth slow-motion with orchestral swell.",
  },
  {
    id: 17,
    title: "Skyline Confrontation",
    timestamp: "12:00 – 12:45",
    setting: "Hovering platform above council tower during storm.",
    focus: "Final confrontation with Councilor Hale’s enforcers.",
    characters: [
      { name: "Mina Reyes", role: "Performs climactic choreography." },
      { name: "Nova Calder", role: "Broadcasts live to citizens." },
      { name: "Atlas", role: "Projects defensive animations." },
      { name: "Councilor Hale", role: "Commands enforcer drones." },
      { name: "Wisp", role: "Amplifies light shields." },
    ],
    script: [
      { character: "Councilor Hale", line: "Shut them down before emotion riots." },
      { character: "Mina", line: "Neo-Luna deserves to feel!" },
      { character: "Nova", line: "Citizens, follow the light!" },
    ],
    animationPrompt:
      "Epic battle on floating platform, storm clouds, lightning framed around characters, dynamic camera spins, combination of 2D energy effects with 3D staging, heroic color splashes.",
  },
  {
    id: 18,
    title: "Harmony Pulse",
    timestamp: "12:45 – 13:30",
    setting: "Citywide broadcast of the completed Luminous Thread animation.",
    focus: "Release wave that restores creativity.",
    characters: [
      { name: "Mina Reyes", role: "Conducts finale with motion." },
      { name: "Nova Calder", role: "Mixes audio frequencies." },
      { name: "Atlas", role: "Synchronizes distribution grid." },
      { name: "Wisp", role: "Channels collective dreams." },
      { name: "Neo-Luna Citizens", role: "Experience the awakening." },
    ],
    script: [
      { character: "Mina", line: "Every story, every heartbeat—ignite!" },
      { character: "Atlas", line: "Broadcast penetration at 98%. Emotional resonance peaking." },
      { character: "Citizen Chorus", line: "We remember." },
    ],
    animationPrompt:
      "Massive energy wave sweeping city, buildings lighting up like stained glass, montage of citizens reacting, fluid transitions between macro and micro shots, uplifting orchestral-electronic fusion.",
  },
  {
    id: 19,
    title: "Neo-Luna Reborn",
    timestamp: "13:30 – 14:15",
    setting: "City transforms with new art sprouting across districts.",
    focus: "Show aftermath and hope.",
    characters: [
      { name: "Mina Reyes", role: "Breathes in newfound freedom." },
      { name: "Nova Calder", role: "Projects community mural." },
      { name: "Atlas", role: "Upgrades to communal AI." },
      { name: "Dr. Kaito Sorin", role: "Witnesses revival." },
      { name: "Wisp", role: "Dances through air celebrating." },
    ],
    script: [
      { character: "Dr. Sorin", line: "Your parents would be proud. So is the city." },
      { character: "Nova", line: "Let’s keep the pulse beating." },
      { character: "Mina", line: "Together, we animate tomorrow." },
    ],
    animationPrompt:
      "Daytime city blooming with holographic flora, murals animating, citizens collaborating, warm sunlight with soft lens flares, gentle glide camera moves.",
  },
  {
    id: 20,
    title: "Post-Credit Spark",
    timestamp: "14:15 – 15:00",
    setting: "Quiet rooftop where Mina sketches new ideas under starlight.",
    focus: "Tease future adventures and close on intimate note.",
    characters: [
      { name: "Mina Reyes", role: "Reflects and begins new storyboard." },
      { name: "Atlas", role: "Now speaking from citywide network." },
      { name: "Wisp", role: "Plays with stardust, hinting at undiscovered stories." },
    ],
    script: [
      { character: "Atlas", line: "Neo-Luna requests a new anthology of dreams." },
      { character: "Mina", line: "Good. I’ve got twenty more scenes ready." },
      { character: "Wisp", line: "The night hums with unwritten light." },
    ],
    animationPrompt:
      "Serene night sky, constellations forming animation frames, Mina sketching with glowing pen, soft piano score, slow zoom out revealing city alive beneath.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-slate-900 to-purple-900 text-zinc-100">
      <main className="mx-auto max-w-5xl px-6 py-16 sm:px-10 lg:px-16">
        <header className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur">
          <p className="text-sm uppercase tracking-[0.3em] text-purple-200">
            Luminous Thread Project Bible
          </p>
          <h1 className="text-4xl font-semibold sm:text-5xl">
            Neo-Luna Resonance · 15 Minute Animated Short
          </h1>
          <p className="max-w-3xl text-lg text-purple-100/90">
            A 15-minute sci-fi coming-of-age story told through 20 cinematic
            scenes. Follow Mina Reyes—an animator on the verge of losing her
            city’s creative pulse—as she, Atlas, and allies ignite the Luminous
            Thread to restore imagination across Neo-Luna.
          </p>
          <div className="flex flex-wrap gap-4 text-sm text-purple-200">
            <span className="rounded-full border border-purple-300/40 px-4 py-2">
              Core Themes: Creative resistance · Found family · Light vs. control
            </span>
            <span className="rounded-full border border-purple-300/40 px-4 py-2">
              Visual Style: Stylized 3D with 2D energy overlays
            </span>
            <span className="rounded-full border border-purple-300/40 px-4 py-2">
              Runtime: 15:00 · 20 scenes · ~45s per scene
            </span>
          </div>
        </header>

        <section className="mt-14 space-y-12">
          {scenes.map((scene) => (
            <article
              key={scene.id}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl shadow-purple-500/10 transition hover:border-purple-300/40 hover:bg-white/10"
            >
              <div className="pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full bg-purple-500/20 blur-3xl" />
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3 text-sm text-purple-200">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-500/30 font-semibold">
                    {scene.id.toString().padStart(2, "0")}
                  </span>
                  <span>{scene.timestamp}</span>
                </div>
                <h2 className="text-2xl font-semibold text-white">
                  {scene.title}
                </h2>
              </div>

              <p className="mt-6 text-sm uppercase tracking-[0.2em] text-purple-200">
                Setting
              </p>
              <p className="mt-2 text-base text-purple-100">{scene.setting}</p>

              <p className="mt-6 text-sm uppercase tracking-[0.2em] text-purple-200">
                Story Beat
              </p>
              <p className="mt-2 text-base text-purple-100">{scene.focus}</p>

              <div className="mt-6">
                <p className="text-sm uppercase tracking-[0.2em] text-purple-200">
                  Characters Present
                </p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {scene.characters.map((character) => (
                    <li
                      key={character.name}
                      className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3"
                    >
                      <p className="font-medium text-white">{character.name}</p>
                      <p className="text-sm text-purple-200">{character.role}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <p className="text-sm uppercase tracking-[0.2em] text-purple-200">
                  Scripted Moments
                </p>
                <div className="mt-4 space-y-3">
                  {scene.script.map((line, index) => (
                    <p
                      key={`${line.character}-${index}`}
                      className="rounded-2xl border border-purple-500/20 bg-black/30 px-4 py-3 text-purple-100"
                    >
                      <span className="font-semibold text-purple-50">
                        {line.character}:
                      </span>{" "}
                      {line.line}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <p className="text-sm uppercase tracking-[0.2em] text-purple-200">
                  Animation Prompt
                </p>
                <p className="mt-3 rounded-2xl border border-purple-400/20 bg-purple-500/10 p-4 text-sm leading-relaxed text-purple-100">
                  {scene.animationPrompt}
                </p>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
