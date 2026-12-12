// ╔══════════════════════════════════════════════════════════════════════════════╗
// ║                         🍃  CUSTOMIZE EVERYTHING HERE  🍃                      ║
// ║                                                                              ║
// ║  This is the ONLY file you need to edit. index.html reads everything from    ║
// ║  here. Sections:                                                             ║
// ║     1. YOU            6. SERVERS PAGE      11. CURSOR & CLICKS               ║
// ║     2. ENTER SCREEN   7. BOT PAGE          12. PAGE INFO                     ║
// ║     3. PROFILE PAGE   8. COLOURS & FONTS                                     ║
// ║     4. WIDGETS        9. BACKGROUND                                          ║
// ║     5. MUSIC         10. ANIMATIONS                                          ║
// ║                                                                              ║
// ║  RULES                                                                       ║
// ║  • Text goes inside quotes:        name: 'Leafy',                            ║
// ║  • On/off switches are true/false: show: true,                               ║
// ║  • Numbers have no quotes:         count: 26,                                ║
// ║  • Colours are hex codes:          '#4ade80'  (pick at htmlcolorcodes.com)   ║
// ║  • Lists are in [ square brackets ], items separated by commas.              ║
// ║  • Every line ends with a comma. Lines starting with // are notes.           ║
// ║  • Broke something? The page shows a red box. Undo your last edit.           ║
// ║  • After saving on GitHub, the site updates in ~1 minute (hard-refresh).     ║
// ║                                                                              ║
// ║  ICONS you can use anywhere it says icon:                                    ║
// ║    pin code leaf headphones gamepad flame tree shield crown star heart bot   ║
// ║    music users sparkle link clock check snowflake sprout globe coffee        ║
// ║    discord youtube twitter instagram github tiktok twitch website email     ║
// ║    reddit steam spotify telegram roblox                                      ║
// ╚══════════════════════════════════════════════════════════════════════════════╝
window.BIO = {

  // ══════════════════════════════════════════════════════════════════════════
  //  1. YOU
  // ══════════════════════════════════════════════════════════════════════════
  discordId: '1314899151640858674', // live avatar, status, Spotify & games via Lanyard (stay in discord.gg/lanyard)

  // ══════════════════════════════════════════════════════════════════════════
  //  2. ENTER SCREEN: a sprout grows, you tap, leaves burst out.
  //     Browsers only allow music to autoplay after a tap, so keep this on if you use music.
  // ══════════════════════════════════════════════════════════════════════════
  enter: {
    show: true,
    text: 'tap to grow',             // shown in the fancy italic font
    subtext: 'leafy.bio',            // small text under it. '' hides it
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  3. PROFILE PAGE
  // ══════════════════════════════════════════════════════════════════════════
  profile: {
    name: 'Leafy',                   // '' = your Discord display name
    avatar: '',                      // '' = live Discord avatar, or paste an image link
    showDecoration: true,            // your Discord avatar decoration
    showUsername: true,              // @username under the name
    showStatus: true,                // status pill: online dot + custom status
    roles: [                         // typed out one by one under your name. [] hides it
      'Discord moderator',
      'Founder of Leaf Advertising',
      'Bot developer',
      'Programmer',
    ],
    meta: [                          // small icon line. url is optional
      { icon: 'pin',  text: 'India' },
      { icon: 'code', text: 'Programmer' },
      { icon: 'leaf', text: 'Leaf ads', url: 'https://discord.gg/Gm3AtHPzeV' },
    ],
    badges: [                        // round badges. Hover/tap shows the label. [] hides them
      { icon: 'flame', label: 'Active staff' },
      { icon: 'tree',  label: 'Christmas 2026' },
      { icon: 'leaf',  label: 'Leaf founder' },
      { icon: 'bot',   label: 'Bot developer' },
    ],
    socials: [                       // icon buttons. url '' on discord = your profile
      { icon: 'discord', label: '@._maple1', url: '' },
      { icon: 'email',   label: 'Email',     url: 'mailto:undeadisop@gmail.com' },
      // { icon: 'github',  label: 'GitHub',  url: 'https://github.com/yourname' },
      // { icon: 'youtube', label: 'YouTube', url: 'https://youtube.com/@yourchannel' },
    ],
    buttons: [                       // big buttons on the profile card. url '' = your Discord profile, '#servers' / '#bot' = go to that page
      { label: 'DM me', icon: 'discord', url: '', style: 'solid' },
      { label: 'Where I work', icon: 'users', url: '#servers', style: 'ghost' },
    ],
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  4. WIDGETS: the boxes next to your profile card
  // ══════════════════════════════════════════════════════════════════════════
  widgets: {
    about: {
      show: true,
      title: 'about me',
      text: "Heya, I'm Leafy! I'm a Discord moderator, admin and owner in multiple servers, including my own Leaf Advertising. I'm 16 years old and a proud Indian.",
      tags: [
        { icon: 'headphones', text: 'Music' },
        { icon: 'gamepad',    text: 'Gaming' },
        { icon: 'leaf',       text: 'Leaf' },
        { icon: 'code',       text: 'Coding' },
      ],
    },
    clock: {
      show: true,
      title: 'my time',
      timezone: 'Asia/Kolkata',
      label: 'India · IST',
      hour12: true,                 // true = 7:41 PM, false = 19:41
    },
    activity: {
      show: true,
      title: 'right now',
      idleText: 'Not doing anything right now',
      showSpotify: true,
      showGames: true,
    },
    staff: {                         // teaser box that links to the servers page
      show: true,
      title: 'where i work',
      text: 'Staff in {count} servers',  // {count} = number of servers
      button: 'See all',
    },
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  5. MUSIC: spinning vinyl player. Upload mp3s into the "music" folder.
  //     If a file is missing the player hides itself. tracks: [] = no player.
  // ══════════════════════════════════════════════════════════════════════════
  music: {
    title: 'on repeat',
    volume: 0.35,                    // 0 to 1
    shuffle: false,
    autoplay: true,                  // start after the enter screen
    tracks: [
      { title: 'sunset.', artist: 'chill mix', src: 'music/sunset.mp3', cover: '' }, // cover '' = leaf
      // { title: 'song 2', artist: 'artist', src: 'music/song2.mp3', cover: '' },
    ],
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  6. SERVERS PAGE: live name, icon, banner, online & members from each invite
  // ══════════════════════════════════════════════════════════════════════════
  servers: {
    show: true,
    navLabel: 'Servers',
    eyebrow: '02 · *servers*',        // tiny label above the title. '' hides it
    title: 'where i *work*',          // put *stars* around a word to make it fancy italic
    subtitle: 'servers i help run',
    showOnline: true,
    showMembers: true,
    hideBroken: true,                // hide servers whose invite expired
    joinText: 'Join',
    list: [
      { invite: 'Gm3AtHPzeV', role: 'Founder' },            // Leaf Advertising
      { invite: 'BgnTUrh2PX', role: 'Helper' }, // AYS
      { invite: 'ua-advertising-983389622593802290',    role: 'Developer' },    // Obsidian Advertising
      { invite: 'XuYNehJfCW', role: 'Developer' },          // Steal cash from others
      { invite: '4PMVHz3yRK', role: 'Trial Moderator' },    // Mucher
      { invite: 'KkFhDcq52z',  role: 'Trail Moderator' },   // m2c
      { invite: '4mjbQBtHQ4', role: 'Administrator' },     // fish guy
      { invite: 'nJZvn4jUuN', role: 'Developer' },
      // { invite: 'recruitments', role: 'Former Staff' },  // GenreHub
    ],
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  7. BOT PAGE
  // ══════════════════════════════════════════════════════════════════════════
  bot: {
    show: true,
    navLabel: 'StaffHub',
    eyebrow: '03 · *bot*',
    title: 'my *bot*',
    name: 'StaffHub',
    tagline: 'Staff management bot · private, set up by me',
    icon: '',                        // image link, '' = emoji
    emoji: '🧑‍💼',
    healthUrl: 'https://staff-utility.apps.bot-hosting.cloud/health', // live online badge. '' hides it
    summary: 'Runs the whole staff pipeline: people apply, managers review, accepted staff get verified with the right roles and nickname, and promotions, strikes, breaks and activity are tracked automatically from a web dashboard.',
    highlights: ['Admin dashboard', 'Live roster', 'Image cards', 'Components V2', 'Single or dual server'],
    features: [
      { icon: '📝', title: 'Applications', text: 'Custom questions. Accept, deny or interview in one click.' },
      { icon: '🪪', title: 'Verification', text: 'Pick a position; roles and nickname set in both servers.' },
      { icon: '⬆️', title: 'Promotions', text: 'Roles swap and an announcement posts automatically.' },
      { icon: '⚠️', title: 'Strikes', text: 'Strike limit with alert, demote or remove actions.' },
      { icon: '🌴', title: 'Breaks (LOA)', text: 'LOA role added and removed on the return date.' },
      { icon: '📈', title: 'Activity', text: 'Leaderboard and a weekly inactive-staff report.' },
    ],
    access: {
      title: 'Want StaffHub in your server?',
      text: 'It is locked to my account, so there is no invite link. DM me and I will set it up with you.',
      button: 'DM me to get it',
      url: '',                       // '' = your Discord profile
    },
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  8. COLOURS & FONTS
  // ══════════════════════════════════════════════════════════════════════════
  theme: {
    accent: '#4ade80',               // main green (buttons, icons, glows)
    accent2: '#22c55e',              // second green (gradients)
    accent3: '#bef264',              // lime highlight (name shimmer, sparkles)
    background: '#030604',           // page background
    card: '#0a110c',                 // card colour
    cardOpacity: 0.78,               // 0 = see-through glass, 1 = solid
    cardBlur: 14,                    // glass blur in px
    border: 0.14,                    // card border strength 0 to 1
    radius: 26,                      // card corner roundness in px
    text: '#f1fff5',
    muted: '#8fa898',
    font: 'Outfit',                  // any Google Font name
    headingFont: 'Outfit',           // font for headings & your name
    accentFont: 'Instrument Serif',  // fancy italic font for typed roles and *starred* words in titles. '' = off
    nameSize: 52,                    // your name size in px (desktop)
    fitToScreen: true,               // shrink pages slightly on short screens so nothing is cut off
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  9. BACKGROUND
  // ══════════════════════════════════════════════════════════════════════════
  background: {
    leaves: {
      show: true,
      count: 28,                     // how many leaves fall at once (phones use about half)
      minSize: 12,
      maxSize: 28,
      speed: 1,                      // 0.5 = slow, 2 = fast
      opacity: 0.8,
      colors: ['#4ade80', '#22c55e', '#16a34a', '#86efac', '#bef264', '#15803d'],
      mouseRepel: true,              // leaves move away from your mouse
    },
    fireflies: { show: true, count: 34, color: '#d9f99d' },
    snow:      { show: false, count: 40 },
    aurora:    { show: true, colors: ['#16a34a', '#0d9488', '#65a30d'], opacity: 0.22 }, // soft moving glow
    rays:      { show: true, opacity: 0.6 },    // soft light rays from the top
    vignette:  { show: true },                  // darker edges
    grain:     { show: true, opacity: 0.05 },   // subtle film grain
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  10. ANIMATIONS: turn any of them off
  // ══════════════════════════════════════════════════════════════════════════
  animations: {
    speed: 1,                        // multiplies all UI animation speeds. 0.5 = slower, 1.5 = faster
    entrance: true,                  // cards float in when a page appears
    typewriter: true,                // roles typed under your name
    nameShimmer: true,               // light sweeps across your name
    avatarOrbit: true,               // little leaves orbit your avatar
    spotlight: true,                 // cards glow where your mouse is
    tilt: true,                      // cards tilt slightly with the mouse
    magnetic: true,                  // buttons pull toward the mouse
    countUp: true,                   // server numbers count up
    vinylSpin: true,                 // record spins while music plays
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  11. CURSOR & CLICKS
  // ══════════════════════════════════════════════════════════════════════════
  cursor: {
    trail: true,                     // tiny leaves follow your mouse (desktop)
    clickBurst: true,                // clicking anywhere pops out leaves
    burstCount: 10,
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  12. PAGE INFO
  // ══════════════════════════════════════════════════════════════════════════
  meta: {
    title: 'Leafy 🍃',               // browser tab title
    profileNavLabel: 'Profile',      // label in the bottom dock
    scrollHint: 'scroll',            // tiny hint on the first page. '' hides it
    footer: 'grown by Leafy 🍃',      // text at the bottom of the last page. '' hides it
  },
};
