export interface GenerationConfig {
  prompt: string;
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
  density: 'compact' | 'normal' | 'spacious';
}

export interface GeneratedResult {
  html: string;
  css: string;
  layoutType: string;
  themeType: string;
}

const LAYOUT_KEYWORDS = [
  { key: 'dashboard', weight: 10 },
  { key: 'analytics', weight: 10 },
  { key: 'login', weight: 10 },
  { key: 'auth', weight: 10 },
  { key: 'landing', weight: 10 },
  { key: 'game', weight: 10 },
  { key: 'music', weight: 10 },
  { key: 'profile', weight: 10 },
  { key: 'settings', weight: 10 },
  { key: 'chat', weight: 10 },
  { key: 'checkout', weight: 10 },
  { key: 'e-commerce', weight: 10 },
  { key: 'product', weight: 10 },
];

const THEME_KEYWORDS = [
  { key: 'neon', weight: 5 },
  { key: 'cyberpunk', weight: 5 },
  { key: 'glassmorphism', weight: 5 },
  { key: 'minimal', weight: 5 },
  { key: 'light', weight: 5 },
  { key: 'dark', weight: 5 },
  { key: 'retro', weight: 5 },
  { key: 'corporate', weight: 5 },
  { key: 'nature', weight: 5 },
  { key: 'ocean', weight: 5 },
];

function extractKeyword(prompt: string, keywords: typeof LAYOUT_KEYWORDS) {
  const lowerPrompt = prompt.toLowerCase();
  let bestMatch = keywords[0].key;
  let maxWeight = 0;
  
  for (const kw of keywords) {
    if (lowerPrompt.includes(kw.key)) {
      if (kw.weight > maxWeight) {
        maxWeight = kw.weight;
        bestMatch = kw.key;
      }
    }
  }
  return maxWeight > 0 ? bestMatch : 'default';
}

export function generateUI(config: GenerationConfig): GeneratedResult {
  const layout = extractKeyword(config.prompt, LAYOUT_KEYWORDS);
  const theme = extractKeyword(config.prompt, THEME_KEYWORDS);
  
  let html = '';
  let css = '';
  
  const pColor = config.primaryColor || '#7c3aed';
  const sColor = config.secondaryColor || '#1e1e2e';
  let font = config.fontFamily || 'Inter, sans-serif';
  
  // Handle specific font families
  if (font === 'Space Grotesk') font = "'Space Grotesk', sans-serif";
  else if (font === 'Syne') font = "'Syne', sans-serif";
  else if (font === 'Fira Code') font = "'Fira Code', monospace";
  else if (font === 'JetBrains Mono') font = "'JetBrains Mono', monospace";
  else font = "'Inter', sans-serif";
  
  let padding = '1.5rem';
  let gap = '1.5rem';
  if (config.density === 'compact') { padding = '1rem'; gap = '1rem'; }
  if (config.density === 'spacious') { padding = '2.5rem'; gap = '2.5rem'; }

  // Theme setup
  let bg = '#0f0f13';
  let cardBg = sColor;
  let text = '#ffffff';
  let textMuted = 'rgba(255, 255, 255, 0.6)';
  let accent = pColor;
  let cardBorder = '1px solid rgba(255,255,255,0.05)';
  let backdrop = 'none';
  let shadow = '0 4px 20px rgba(0,0,0,0.2)';
  
  if (theme === 'neon' || theme === 'cyberpunk') {
    bg = '#050505';
    accent = '#00ffff';
    cardBg = '#111111';
    cardBorder = `1px solid ${accent}40`;
    shadow = `0 0 15px ${accent}40`;
    text = '#ffffff';
    textMuted = `${accent}90`;
  } else if (theme === 'minimal' || theme === 'light') {
    bg = '#f9fafb';
    cardBg = '#ffffff';
    text = '#111827';
    textMuted = '#6b7280';
    cardBorder = '1px solid #e5e7eb';
    shadow = '0 1px 3px rgba(0,0,0,0.1)';
  } else if (theme === 'glassmorphism') {
    bg = 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)';
    cardBg = 'rgba(255, 255, 255, 0.05)';
    backdrop = 'blur(16px)';
    cardBorder = '1px solid rgba(255, 255, 255, 0.1)';
    text = '#ffffff';
    textMuted = 'rgba(255, 255, 255, 0.7)';
  } else if (theme === 'nature') {
    bg = '#f0fdf4';
    cardBg = '#ffffff';
    text = '#064e3b';
    textMuted = '#047857';
    accent = '#10b981';
    cardBorder = '1px solid #d1fae5';
  } else if (theme === 'ocean') {
    bg = '#ecfeff';
    cardBg = '#ffffff';
    text = '#164e63';
    textMuted = '#0891b2';
    accent = '#06b6d4';
    cardBorder = '1px solid #cffafe';
  }
  
  css = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=Syne:wght@400;500;600;700&family=Fira+Code:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap');

:root {
  --bg: ${bg};
  --card-bg: ${cardBg};
  --text: ${text};
  --text-muted: ${textMuted};
  --accent: ${accent};
  --card-border: ${cardBorder};
  --padding: ${padding};
  --gap: ${gap};
  --font: ${font};
  --shadow: ${shadow};
  --backdrop: ${backdrop};
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: var(--font);
  background: var(--bg);
  color: var(--text);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.container {
  padding: var(--padding);
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.card {
  background: var(--card-bg);
  border: var(--card-border);
  border-radius: 16px;
  padding: var(--padding);
  box-shadow: var(--shadow);
  backdrop-filter: var(--backdrop);
  -webkit-backdrop-filter: var(--backdrop);
  transition: transform 0.2s ease;
}

.card:hover {
  transform: translateY(-2px);
}

.btn {
  background: var(--accent);
  color: #fff;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: var(--font);
  box-shadow: 0 4px 12px color-mix(in srgb, var(--accent) 40%, transparent);
}

.btn:hover {
  filter: brightness(1.1);
  transform: translateY(-1px);
  box-shadow: 0 6px 16px color-mix(in srgb, var(--accent) 60%, transparent);
}

.btn-outline {
  background: transparent;
  color: var(--text);
  border: 1px solid var(--card-border);
  box-shadow: none;
}
.btn-outline:hover {
  background: color-mix(in srgb, var(--text) 5%, transparent);
}

.input {
  width: 100%;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  background: color-mix(in srgb, var(--text) 5%, transparent);
  border: 1px solid var(--card-border);
  color: var(--text);
  font-family: var(--font);
  transition: border-color 0.2s ease;
  outline: none;
}
.input:focus {
  border-color: var(--accent);
}

h1 { font-size: 2.5rem; font-weight: 700; margin-bottom: 0.5rem; letter-spacing: -0.02em; }
h2 { font-size: 1.5rem; font-weight: 600; margin-bottom: 1rem; letter-spacing: -0.01em; }
h3 { font-size: 1.125rem; font-weight: 600; margin-bottom: 0.5rem; }
p { color: var(--text-muted); line-height: 1.6; }

.flex { display: flex; }
.flex-col { display: flex; flex-direction: column; }
.gap { gap: var(--gap); }
.gap-sm { gap: calc(var(--gap) / 2); }
.items-center { align-items: center; }
.justify-between { justify-content: space-between; }
.justify-center { justify-content: center; }
.grid { display: grid; }
.grid-cols-2 { grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); }
.grid-cols-3 { grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); }
.grid-cols-4 { grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); }
.w-full { width: 100%; }
.mt { margin-top: var(--gap); }
.mt-sm { margin-top: calc(var(--gap) / 2); }
.text-sm { font-size: 0.875rem; color: var(--text-muted); }
.text-xs { font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em; font-weight: 600; }
.text-accent { color: var(--accent); }

.avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--accent) 20%, transparent);
  border: 2px solid var(--accent);
}

.badge {
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  background: color-mix(in srgb, var(--accent) 15%, transparent);
  color: var(--accent);
  font-size: 0.75rem;
  font-weight: 600;
}
`;

  switch (layout) {
    case 'dashboard':
    case 'analytics':
      html = `
<div class="container flex gap">
  <!-- Sidebar -->
  <div style="width: 260px; flex-shrink: 0;" class="flex-col gap card">
    <div class="flex items-center gap-sm" style="margin-bottom: 2rem;">
      <div style="width:32px; height:32px; background:var(--accent); border-radius:8px;"></div>
      <h2 style="margin:0;">NexusUI</h2>
    </div>
    
    <div class="flex-col gap-sm">
      <div class="text-xs" style="margin-bottom: 0.5rem">Menu</div>
      <a style="color: var(--accent); font-weight:500; display:flex; align-items:center; gap:10px; padding:0.5rem; background:color-mix(in srgb, var(--accent) 10%, transparent); border-radius:8px; cursor:pointer;">
        Overview
      </a>
      <a style="color: var(--text-muted); font-weight:500; display:flex; align-items:center; gap:10px; padding:0.5rem; cursor:pointer; transition:color 0.2s;">
        Analytics
      </a>
      <a style="color: var(--text-muted); font-weight:500; display:flex; align-items:center; gap:10px; padding:0.5rem; cursor:pointer; transition:color 0.2s;">
        Customers
      </a>
      <a style="color: var(--text-muted); font-weight:500; display:flex; align-items:center; gap:10px; padding:0.5rem; cursor:pointer; transition:color 0.2s;">
        Transactions
      </a>
    </div>
    
    <div style="margin-top:auto;" class="flex items-center gap-sm">
      <div class="avatar" style="width:36px; height:36px;"></div>
      <div>
        <div style="font-weight:500; font-size:0.875rem;">Alex Designer</div>
        <div class="text-xs">Pro Plan</div>
      </div>
    </div>
  </div>

  <!-- Main Content -->
  <div class="w-full flex-col gap">
    <div class="flex justify-between items-center card" style="padding: 1rem 1.5rem">
      <h2 style="margin:0">Dashboard Overview</h2>
      <div class="flex gap-sm">
        <input type="text" class="input" placeholder="Search..." style="width:200px; padding:0.5rem 1rem;">
        <button class="btn">Export</button>
      </div>
    </div>
    
    <div class="grid grid-cols-4 gap">
      <div class="card">
        <div class="flex justify-between items-center" style="margin-bottom:1rem;">
          <div class="text-sm font-medium">Total Revenue</div>
          <div class="text-accent">+12.5%</div>
        </div>
        <h2 style="margin:0">$45,231.89</h2>
      </div>
      <div class="card">
        <div class="flex justify-between items-center" style="margin-bottom:1rem;">
          <div class="text-sm font-medium">Active Users</div>
          <div class="text-accent">+5.2%</div>
        </div>
        <h2 style="margin:0">12,490</h2>
      </div>
      <div class="card">
        <div class="flex justify-between items-center" style="margin-bottom:1rem;">
          <div class="text-sm font-medium">Subscriptions</div>
          <div class="text-accent">+18.1%</div>
        </div>
        <h2 style="margin:0">2,314</h2>
      </div>
      <div class="card">
        <div class="flex justify-between items-center" style="margin-bottom:1rem;">
          <div class="text-sm font-medium">Conversion Rate</div>
          <div class="text-accent" style="color: #ef4444">-1.4%</div>
        </div>
        <h2 style="margin:0">3.8%</h2>
      </div>
    </div>
    
    <div class="grid grid-cols-2 gap">
      <div class="card flex-col gap" style="min-height: 350px">
        <div class="flex justify-between items-center">
          <h3 style="margin:0">Revenue Over Time</h3>
          <div class="badge">Weekly</div>
        </div>
        <div style="flex:1; border-bottom: 1px dashed var(--card-border); border-left: 1px dashed var(--card-border); position:relative; margin-top:2rem;">
          <!-- Mock Chart -->
          <div style="position:absolute; bottom:0; left:10%; width:10%; height:40%; background:color-mix(in srgb, var(--accent) 50%, transparent); border-radius:4px 4px 0 0;"></div>
          <div style="position:absolute; bottom:0; left:30%; width:10%; height:60%; background:color-mix(in srgb, var(--accent) 70%, transparent); border-radius:4px 4px 0 0;"></div>
          <div style="position:absolute; bottom:0; left:50%; width:10%; height:30%; background:color-mix(in srgb, var(--accent) 40%, transparent); border-radius:4px 4px 0 0;"></div>
          <div style="position:absolute; bottom:0; left:70%; width:10%; height:80%; background:var(--accent); border-radius:4px 4px 0 0;"></div>
        </div>
      </div>
      <div class="card flex-col gap" style="min-height: 350px">
        <h3 style="margin:0">Recent Transactions</h3>
        <div class="flex-col gap-sm mt-sm">
          <div class="flex justify-between items-center" style="padding-bottom:1rem; border-bottom:1px solid var(--card-border);">
            <div>
              <div style="font-weight:500;">Stripe Subscription</div>
              <div class="text-sm">Today, 2:45 PM</div>
            </div>
            <div style="font-weight:600;">+$129.00</div>
          </div>
          <div class="flex justify-between items-center" style="padding-bottom:1rem; border-bottom:1px solid var(--card-border);">
            <div>
              <div style="font-weight:500;">AWS Hosting</div>
              <div class="text-sm">Yesterday, 1:12 PM</div>
            </div>
            <div style="font-weight:600; color:var(--text-muted)">-$45.00</div>
          </div>
          <div class="flex justify-between items-center" style="padding-bottom:1rem; border-bottom:1px solid var(--card-border);">
            <div>
              <div style="font-weight:500;">Refund #8432</div>
              <div class="text-sm">Oct 24, 10:20 AM</div>
            </div>
            <div style="font-weight:600; color:var(--text-muted)">-$29.00</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`;
      break;

    case 'login':
    case 'auth':
      html = `
<div style="height: 100vh; display: flex; align-items: center; justify-content: center; padding: var(--padding);">
  <div style="position:absolute; inset:0; z-index:-1; overflow:hidden;">
    <div style="position:absolute; top:-20%; left:-10%; width:50vw; height:50vw; background:color-mix(in srgb, var(--accent) 20%, transparent); filter:blur(100px); border-radius:50%;"></div>
    <div style="position:absolute; bottom:-20%; right:-10%; width:40vw; height:40vw; background:color-mix(in srgb, var(--accent) 15%, transparent); filter:blur(120px); border-radius:50%;"></div>
  </div>
  
  <div class="card flex-col gap" style="width: 100%; max-width: 440px; position:relative; z-index:1;">
    <div style="text-align: center; margin-bottom:1rem;">
      <div style="width:48px; height:48px; background:var(--accent); border-radius:12px; margin:0 auto 1.5rem auto; display:flex; align-items:center; justify-content:center;">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
      </div>
      <h2 style="margin-bottom:0.5rem">Welcome Back</h2>
      <p>Enter your details to access your account</p>
    </div>
    
    <div class="flex-col gap-sm">
      <label class="text-sm font-medium">Email Address</label>
      <input type="email" class="input" placeholder="hello@example.com">
    </div>
    
    <div class="flex-col gap-sm">
      <div class="flex justify-between items-center">
        <label class="text-sm font-medium">Password</label>
        <a href="#" class="text-sm text-accent" style="text-decoration:none;">Forgot password?</a>
      </div>
      <input type="password" class="input" placeholder="••••••••">
    </div>
    
    <div class="flex items-center gap-sm" style="margin-top:0.5rem;">
      <input type="checkbox" id="remember" style="width:16px; height:16px; accent-color:var(--accent);">
      <label for="remember" class="text-sm">Remember me for 30 days</label>
    </div>
    
    <button class="btn w-full mt-sm" style="padding: 1rem;">Sign In</button>
    
    <div style="position:relative; text-align:center; margin:1.5rem 0;">
      <div style="position:absolute; top:50%; left:0; right:0; border-top:1px solid var(--card-border); z-index:1;"></div>
      <span style="background:var(--card-bg); padding:0 1rem; position:relative; z-index:2; font-size:0.875rem; color:var(--text-muted);">Or continue with</span>
    </div>
    
    <div class="flex gap-sm">
      <button class="btn-outline w-full" style="padding:0.75rem; border-radius:8px; font-weight:500; display:flex; align-items:center; justify-content:center; gap:0.5rem; cursor:pointer;">
        Google
      </button>
      <button class="btn-outline w-full" style="padding:0.75rem; border-radius:8px; font-weight:500; display:flex; align-items:center; justify-content:center; gap:0.5rem; cursor:pointer;">
        GitHub
      </button>
    </div>
    
    <p style="text-align:center; margin-top:1.5rem; font-size:0.875rem;">
      Don't have an account? <a href="#" class="text-accent" style="text-decoration:none; font-weight:600;">Sign up</a>
    </p>
  </div>
</div>`;
      break;

    case 'landing':
      html = `
<div style="min-height: 100vh; display: flex; flex-direction: column;">
  <!-- Nav -->
  <nav class="container flex justify-between items-center" style="padding-top:1.5rem; padding-bottom:1.5rem;">
    <div class="flex items-center gap-sm">
      <div style="width:32px; height:32px; background:var(--accent); border-radius:8px;"></div>
      <div style="font-weight:700; font-size:1.25rem;">Aura</div>
    </div>
    <div class="flex gap" style="display: none; @media (min-width: 768px) { display: flex; }">
      <a href="#" style="color:var(--text); text-decoration:none; font-weight:500;">Features</a>
      <a href="#" style="color:var(--text); text-decoration:none; font-weight:500;">Testimonials</a>
      <a href="#" style="color:var(--text); text-decoration:none; font-weight:500;">Pricing</a>
    </div>
    <div class="flex gap-sm">
      <button class="btn-outline" style="padding:0.5rem 1rem; border-radius:8px; cursor:pointer;">Log in</button>
      <button class="btn">Get Started</button>
    </div>
  </nav>

  <!-- Hero -->
  <header class="container flex-col items-center justify-center text-center" style="flex:1; padding-top:6rem; padding-bottom:6rem; max-width:800px;">
    <div class="badge" style="margin-bottom:2rem;">✨ Introducing Aura 2.0 - The next generation</div>
    <h1 style="font-size: clamp(2.5rem, 5vw, 4rem); line-height:1.1; margin-bottom:1.5rem;">
      Design incredible interfaces with <span class="text-accent">artificial intelligence</span>
    </h1>
    <p style="font-size: 1.25rem; margin-bottom:2.5rem; max-width:600px;">
      Aura is a revolutionary design tool that turns your text prompts into production-ready UI components in seconds.
    </p>
    <div class="flex gap-sm justify-center">
      <button class="btn" style="padding: 1rem 2rem; font-size:1.125rem;">Start Designing Free</button>
      <button class="btn-outline" style="padding: 1rem 2rem; font-size:1.125rem; border-radius:8px; cursor:pointer;">View Documentation</button>
    </div>
  </header>

  <!-- Features -->
  <section class="container" style="padding-bottom:6rem;">
    <div style="text-align:center; margin-bottom:4rem;">
      <h2 style="font-size:2.5rem;">Everything you need to build faster</h2>
      <p style="max-width:600px; margin:0 auto;">Stop pushing pixels and start shipping products. Our AI understands your intent and generates perfect code.</p>
    </div>
    
    <div class="grid grid-cols-3 gap">
      <div class="card flex-col gap-sm">
        <div style="width:48px; height:48px; background:color-mix(in srgb, var(--accent) 15%, transparent); color:var(--accent); border-radius:12px; display:flex; align-items:center; justify-content:center; margin-bottom:1rem;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
        </div>
        <h3 style="margin:0;">Lightning Fast</h3>
        <p>Generate complete UIs in under 2 seconds. Iterate rapidly and find the perfect design before writing a single line of code manually.</p>
      </div>
      <div class="card flex-col gap-sm">
        <div style="width:48px; height:48px; background:color-mix(in srgb, var(--accent) 15%, transparent); color:var(--accent); border-radius:12px; display:flex; align-items:center; justify-content:center; margin-bottom:1rem;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
        </div>
        <h3 style="margin:0;">Production Code</h3>
        <p>Exports clean, semantic HTML and CSS. No messy inline styles or bloated generic utility classes unless you want them.</p>
      </div>
      <div class="card flex-col gap-sm">
        <div style="width:48px; height:48px; background:color-mix(in srgb, var(--accent) 15%, transparent); color:var(--accent); border-radius:12px; display:flex; align-items:center; justify-content:center; margin-bottom:1rem;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
        </div>
        <h3 style="margin:0;">Perfectly Themed</h3>
        <p>Our layout engine automatically applies harmonious color palettes, typography, and spacing to ensure everything looks premium.</p>
      </div>
    </div>
  </section>
</div>`;
      break;

    case 'game':
      html = `
<div style="height: 100vh; position:relative; overflow:hidden; background:#000;">
  <!-- Mock Game Background -->
  <div style="position:absolute; inset:0; background:linear-gradient(to bottom, #1a1a2e, #0f0f1a); z-index:0;">
    <div style="position:absolute; top:50%; left:50%; transform:translate(-50%, -50%); width:100%; height:100%; background:radial-gradient(circle at center, transparent 30%, #000 80%);"></div>
    <div style="position:absolute; top:20%; left:30%; width:200px; height:200px; background:var(--accent); filter:blur(150px); opacity:0.3;"></div>
  </div>

  <!-- HUD Overlay -->
  <div style="position:absolute; inset:0; z-index:10; padding:2rem; display:flex; flex-direction:column; justify-content:space-between; pointer-events:none;">
    
    <!-- Top Bar -->
    <div class="flex justify-between items-start w-full">
      <!-- Player Info -->
      <div style="background:rgba(0,0,0,0.6); backdrop-filter:blur(8px); border:1px solid rgba(255,255,255,0.1); border-radius:12px; padding:1rem; pointer-events:auto; display:flex; gap:1rem; align-items:center;">
        <div class="avatar" style="border-color:var(--accent)"></div>
        <div class="flex-col gap" style="gap:0.25rem;">
          <div style="font-weight:700; font-size:1.125rem; letter-spacing:1px; text-transform:uppercase;">CYBER_NINJA</div>
          <div class="text-xs" style="color:var(--accent)">LEVEL 42</div>
        </div>
      </div>
      
      <!-- Score/Timer -->
      <div style="text-align:center; text-shadow:0 0 10px var(--accent);">
        <div style="font-size:2.5rem; font-weight:800; font-family:monospace; line-height:1;">14,592</div>
        <div class="text-xs" style="color:var(--accent);">SCORE</div>
      </div>

      <!-- Minimap Placeholder -->
      <div style="width:180px; height:180px; border-radius:50%; background:rgba(0,0,0,0.6); border:2px solid var(--accent); backdrop-filter:blur(8px); position:relative; overflow:hidden; pointer-events:auto;">
        <!-- Radar lines -->
        <div style="position:absolute; top:50%; width:100%; height:1px; background:rgba(255,255,255,0.2);"></div>
        <div style="position:absolute; left:50%; width:1px; height:100%; background:rgba(255,255,255,0.2);"></div>
        <!-- Player dot -->
        <div style="position:absolute; top:50%; left:50%; transform:translate(-50%, -50%); width:8px; height:8px; background:var(--accent); border-radius:50%; box-shadow:0 0 10px var(--accent);"></div>
        <!-- Enemy dot -->
        <div style="position:absolute; top:30%; left:60%; width:6px; height:6px; background:#ef4444; border-radius:50%; box-shadow:0 0 10px #ef4444;"></div>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="flex justify-between items-end w-full">
      <!-- Health/Energy -->
      <div class="flex-col gap-sm" style="width:300px;">
        <div>
          <div class="flex justify-between text-xs" style="margin-bottom:0.25rem; font-weight:700; text-shadow:0 0 5px #ef4444;">
            <span style="color:#ef4444">HP</span>
            <span>84/100</span>
          </div>
          <div style="width:100%; height:12px; background:rgba(0,0,0,0.6); border-radius:6px; border:1px solid rgba(255,255,255,0.1); overflow:hidden;">
            <div style="width:84%; height:100%; background:linear-gradient(90deg, #991b1b, #ef4444); box-shadow:0 0 10px #ef4444;"></div>
          </div>
        </div>
        <div>
          <div class="flex justify-between text-xs" style="margin-bottom:0.25rem; font-weight:700; text-shadow:0 0 5px var(--accent);">
            <span style="color:var(--accent)">EP</span>
            <span>60/100</span>
          </div>
          <div style="width:100%; height:8px; background:rgba(0,0,0,0.6); border-radius:4px; border:1px solid rgba(255,255,255,0.1); overflow:hidden;">
            <div style="width:60%; height:100%; background:var(--accent); box-shadow:0 0 10px var(--accent);"></div>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex gap-sm" style="pointer-events:auto;">
        <div style="width:64px; height:64px; border-radius:12px; background:rgba(0,0,0,0.6); border:2px solid rgba(255,255,255,0.2); backdrop-filter:blur(8px); display:flex; align-items:center; justify-content:center; position:relative;">
          <span style="font-weight:700; font-size:1.5rem; color:rgba(255,255,255,0.5)">Q</span>
          <div style="position:absolute; bottom:4px; right:4px; width:8px; height:8px; background:#22c55e; border-radius:50%; box-shadow:0 0 8px #22c55e;"></div>
        </div>
        <div style="width:64px; height:64px; border-radius:12px; background:rgba(0,0,0,0.6); border:2px solid var(--accent); box-shadow:0 0 15px color-mix(in srgb, var(--accent) 30%, transparent); backdrop-filter:blur(8px); display:flex; align-items:center; justify-content:center; position:relative;">
          <span style="font-weight:700; font-size:1.5rem; color:var(--text)">E</span>
          <div style="position:absolute; bottom:4px; right:4px; font-size:10px; font-weight:700; color:var(--accent);">ULT</div>
        </div>
        <div style="width:64px; height:64px; border-radius:12px; background:rgba(0,0,0,0.6); border:2px solid rgba(255,255,255,0.2); backdrop-filter:blur(8px); display:flex; align-items:center; justify-content:center; position:relative; overflow:hidden;">
          <span style="font-weight:700; font-size:1.5rem; color:rgba(255,255,255,0.5)">F</span>
          <div style="position:absolute; bottom:0; left:0; width:100%; height:30%; background:rgba(255,255,255,0.1);"></div>
        </div>
      </div>
    </div>
  </div>
</div>`;
      break;

    case 'music':
      html = `
<div style="height: 100vh; display:flex; align-items:center; justify-content:center; padding:var(--padding); background-image:linear-gradient(to bottom, var(--bg), color-mix(in srgb, var(--bg) 80%, var(--accent)));">
  <div class="card flex" style="max-width: 900px; width: 100%; padding:0; overflow:hidden;">
    
    <!-- Sidebar / Playlist -->
    <div style="width:300px; background:rgba(0,0,0,0.2); border-right:1px solid var(--card-border); padding:1.5rem; display:flex; flex-direction:column;">
      <h2 style="font-size:1.25rem; margin-bottom:1.5rem;">Your Library</h2>
      
      <div class="flex-col gap-sm" style="flex:1; overflow-y:auto;">
        <div class="flex items-center gap" style="padding:0.5rem; border-radius:8px; background:color-mix(in srgb, var(--accent) 15%, transparent); cursor:pointer;">
          <div style="width:40px; height:40px; background:var(--accent); border-radius:4px;"></div>
          <div>
            <div style="font-weight:600; font-size:0.875rem; color:var(--accent);">Midnight City</div>
            <div style="font-size:0.75rem; color:var(--text-muted);">M83</div>
          </div>
        </div>
        <div class="flex items-center gap" style="padding:0.5rem; border-radius:8px; cursor:pointer;">
          <div style="width:40px; height:40px; background:#333; border-radius:4px;"></div>
          <div>
            <div style="font-weight:500; font-size:0.875rem;">Nightcall</div>
            <div style="font-size:0.75rem; color:var(--text-muted);">Kavinsky</div>
          </div>
        </div>
        <div class="flex items-center gap" style="padding:0.5rem; border-radius:8px; cursor:pointer;">
          <div style="width:40px; height:40px; background:#444; border-radius:4px;"></div>
          <div>
            <div style="font-weight:500; font-size:0.875rem;">Resonance</div>
            <div style="font-size:0.75rem; color:var(--text-muted);">HOME</div>
          </div>
        </div>
        <div class="flex items-center gap" style="padding:0.5rem; border-radius:8px; cursor:pointer;">
          <div style="width:40px; height:40px; background:#222; border-radius:4px;"></div>
          <div>
            <div style="font-weight:500; font-size:0.875rem;">A Real Hero</div>
            <div style="font-size:0.75rem; color:var(--text-muted);">College</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Player -->
    <div style="flex:1; padding:3rem; display:flex; flex-direction:column; align-items:center; justify-content:center;">
      
      <!-- Album Art -->
      <div style="width:280px; height:280px; border-radius:16px; background:linear-gradient(135deg, var(--accent), #1a1a2e); box-shadow:0 20px 40px rgba(0,0,0,0.4), 0 0 40px color-mix(in srgb, var(--accent) 20%, transparent); margin-bottom:2rem; position:relative; overflow:hidden;">
        <div style="position:absolute; inset:0; background:linear-gradient(to bottom, transparent, rgba(0,0,0,0.4));"></div>
      </div>
      
      <!-- Track Info -->
      <div style="text-align:center; margin-bottom:2rem; width:100%;">
        <h1 style="font-size:1.75rem; margin-bottom:0.25rem;">Midnight City</h1>
        <p style="font-size:1.125rem; color:var(--accent);">M83</p>
      </div>
      
      <!-- Progress -->
      <div style="width:100%; max-width:500px; margin-bottom:2rem;">
        <div style="width:100%; height:6px; background:rgba(255,255,255,0.1); border-radius:3px; position:relative;">
          <div style="position:absolute; top:0; left:0; height:100%; width:35%; background:var(--accent); border-radius:3px; box-shadow:0 0 10px var(--accent);"></div>
          <div style="position:absolute; top:50%; left:35%; transform:translate(-50%, -50%); width:14px; height:14px; background:#fff; border-radius:50%; box-shadow:0 2px 5px rgba(0,0,0,0.5);"></div>
        </div>
        <div class="flex justify-between mt-sm text-xs" style="font-family:monospace;">
          <span>1:24</span>
          <span>4:03</span>
        </div>
      </div>
      
      <!-- Controls -->
      <div class="flex items-center gap" style="gap:2rem;">
        <button style="background:transparent; border:none; color:var(--text-muted); cursor:pointer;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="19 20 9 12 19 4 19 20"/><line x1="5" y1="19" x2="5" y2="5"/></svg>
        </button>
        <button style="width:64px; height:64px; border-radius:50%; background:var(--accent); color:#fff; border:none; display:flex; align-items:center; justify-content:center; cursor:pointer; box-shadow:0 0 20px color-mix(in srgb, var(--accent) 50%, transparent);">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
        </button>
        <button style="background:transparent; border:none; color:var(--text-muted); cursor:pointer;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></svg>
        </button>
      </div>
      
    </div>
  </div>
</div>`;
      break;

    case 'settings':
    case 'profile':
      html = `
<div class="container flex gap" style="max-width:1000px; padding-top:3rem;">
  <!-- Sidebar Navigation -->
  <div style="width: 240px; flex-shrink:0;">
    <h2 style="margin-bottom: 1.5rem; padding-left:1rem;">Settings</h2>
    <div class="flex-col gap-sm">
      <a style="padding:0.75rem 1rem; border-radius:8px; background:color-mix(in srgb, var(--accent) 15%, transparent); color:var(--accent); font-weight:600; cursor:pointer;">Profile</a>
      <a style="padding:0.75rem 1rem; border-radius:8px; color:var(--text-muted); font-weight:500; cursor:pointer;">Account</a>
      <a style="padding:0.75rem 1rem; border-radius:8px; color:var(--text-muted); font-weight:500; cursor:pointer;">Appearance</a>
      <a style="padding:0.75rem 1rem; border-radius:8px; color:var(--text-muted); font-weight:500; cursor:pointer;">Notifications</a>
      <a style="padding:0.75rem 1rem; border-radius:8px; color:var(--text-muted); font-weight:500; cursor:pointer;">Billing</a>
    </div>
  </div>

  <!-- Settings Form -->
  <div class="card w-full flex-col gap" style="padding: 2rem;">
    <div>
      <h2 style="margin:0; margin-bottom:0.5rem;">Public Profile</h2>
      <p>This information will be displayed publicly so be careful what you share.</p>
    </div>
    
    <div style="width:100%; height:1px; background:var(--card-border); margin:1rem 0;"></div>
    
    <div class="flex items-center gap" style="margin-bottom:1rem;">
      <div class="avatar" style="width:80px; height:80px;"></div>
      <div class="flex gap-sm">
        <button class="btn">Change Avatar</button>
        <button class="btn-outline" style="padding:0.75rem 1.5rem; border-radius:8px; cursor:pointer;">Remove</button>
      </div>
    </div>
    
    <div class="grid grid-cols-2 gap">
      <div class="flex-col gap-sm">
        <label class="text-sm font-medium">First Name</label>
        <input type="text" class="input" value="Alex">
      </div>
      <div class="flex-col gap-sm">
        <label class="text-sm font-medium">Last Name</label>
        <input type="text" class="input" value="Designer">
      </div>
    </div>
    
    <div class="flex-col gap-sm">
      <label class="text-sm font-medium">Email Address</label>
      <input type="email" class="input" value="alex@example.com" readonly style="opacity:0.7">
      <p class="text-xs">Contact support to change your email address.</p>
    </div>
    
    <div class="flex-col gap-sm">
      <label class="text-sm font-medium">Bio</label>
      <textarea class="input" rows="4" style="resize:none;">I build beautiful user interfaces.</textarea>
      <p class="text-xs">Brief description for your profile. URLs are hyperlinked.</p>
    </div>
    
    <div style="width:100%; height:1px; background:var(--card-border); margin:1rem 0;"></div>
    
    <div class="flex justify-between items-center">
      <div>
        <h3 style="margin:0;">Profile Visibility</h3>
        <p class="text-sm">Make your profile visible to other users</p>
      </div>
      <!-- Custom Toggle Switch -->
      <label style="position:relative; display:inline-block; width:44px; height:24px;">
        <input type="checkbox" checked style="opacity:0; width:0; height:0;">
        <span style="position:absolute; cursor:pointer; inset:0; background-color:var(--accent); border-radius:24px; transition:.4s;"></span>
        <span style="position:absolute; content:''; height:18px; width:18px; left:3px; bottom:3px; background-color:white; border-radius:50%; transition:.4s; transform:translateX(20px);"></span>
      </label>
    </div>
    
    <div class="flex justify-end gap-sm mt" style="padding-top:1rem;">
      <button class="btn-outline" style="padding:0.75rem 1.5rem; border-radius:8px; cursor:pointer;">Cancel</button>
      <button class="btn">Save Changes</button>
    </div>
  </div>
</div>`;
      break;

    default:
      html = `
<div class="container flex-col gap" style="padding-top:4rem; padding-bottom:4rem;">
  <div style="text-align:center; max-width:600px; margin:0 auto 3rem auto;">
    <div class="badge" style="margin-bottom:1rem; display:inline-block;">Generated Interface</div>
    <h1 style="font-size:3rem; line-height:1.2;">Beautiful UI<br>Designed Instantly</h1>
    <p style="font-size:1.125rem;">This is a dynamic layout generated based on your prompt. Try asking for a specific type of UI like "dashboard" or "login".</p>
  </div>
  
  <div class="flex justify-center gap-sm" style="margin-bottom:3rem;">
    <button class="btn" style="padding:1rem 2rem; font-size:1.125rem;">Primary Action</button>
    <button class="btn-outline" style="padding:1rem 2rem; font-size:1.125rem; border-radius:8px; cursor:pointer;">Secondary Action</button>
  </div>

  <div class="grid grid-cols-3 gap">
    <div class="card flex-col gap-sm">
      <div style="width:48px; height:48px; background:color-mix(in srgb, var(--accent) 15%, transparent); border-radius:12px; margin-bottom:1rem;"></div>
      <h3 style="margin:0;">Card Title One</h3>
      <p class="text-sm">A short description goes here to explain the feature or content of this card in a few lines.</p>
      <a href="#" class="text-accent text-sm" style="text-decoration:none; font-weight:600; margin-top:auto; display:inline-block; padding-top:1rem;">Learn more →</a>
    </div>
    <div class="card flex-col gap-sm">
      <div style="width:48px; height:48px; background:color-mix(in srgb, var(--accent) 15%, transparent); border-radius:12px; margin-bottom:1rem;"></div>
      <h3 style="margin:0;">Card Title Two</h3>
      <p class="text-sm">A short description goes here to explain the feature or content of this card in a few lines.</p>
      <a href="#" class="text-accent text-sm" style="text-decoration:none; font-weight:600; margin-top:auto; display:inline-block; padding-top:1rem;">Learn more →</a>
    </div>
    <div class="card flex-col gap-sm">
      <div style="width:48px; height:48px; background:color-mix(in srgb, var(--accent) 15%, transparent); border-radius:12px; margin-bottom:1rem;"></div>
      <h3 style="margin:0;">Card Title Three</h3>
      <p class="text-sm">A short description goes here to explain the feature or content of this card in a few lines.</p>
      <a href="#" class="text-accent text-sm" style="text-decoration:none; font-weight:600; margin-top:auto; display:inline-block; padding-top:1rem;">Learn more →</a>
    </div>
  </div>
</div>`;
  }

  return { html, css, layoutType: layout, themeType: theme };
}
