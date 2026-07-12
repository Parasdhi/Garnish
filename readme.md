GARNISH.
Restaurant Websites That Actually Sell.

Garnish is a premium digital storefront and agency landing page designed specifically for high-end restaurants. It combines editorial-grade aesthetics with a focus on frictionless commerce and backend workflow automation.

Instead of traditional contact forms, this project features an interactive, terminal-based conversational UI engineered to capture leads and instantly route them to a living CRM via n8n webhooks.

✦ Key Features
Premium Frontend Design: Custom CSS styling with a focus on luxury typography (Playfair Display & Inter), negative space, and a curated color palette (Alabaster, Forest Green, Vintage Gold).

Immersive Interactions: * Custom magnetic cursor with dynamic hover states.

Intersection Observer-powered scroll reveals (reveal-up).

Animated SVG preloader sequence.

Dynamic particle canvas animation in the "Engine" section.

Conversational Terminal UI: A custom-built, multi-step command-line interface for lead generation.

Automation Ready: Pre-configured JavaScript fetch logic ready to pipe lead data directly into backend automation tools.

✦ Tech Stack
HTML5: Semantic markup with accessibility (aria-labels, role attributes) in mind.

CSS3: Vanilla CSS broken into modular files (index.css for variables/base, components.css for scoped blocks). Utilizes CSS variables, flexbox/grid, backdrop filters, and keyframe animations.

Vanilla JavaScript: Zero dependencies. Handles DOM manipulation, canvas rendering (main.js), and the conversational form state machine (terminal.js).

Automation: n8n webhook integration (configured in terminal.js).

✦ Project Structure
Plaintext
├── index.html              # Main HTML entry point
├── styles/
│   ├── index.css           # Global variables, tokens, and base resets
│   └── components.css      # Scoped styles for preloader, nav, hero, terminal, etc.
├── scripts/
│   ├── main.js             # Cursor logic, scroll reveals, canvas animations
│   └── terminal.js         # Conversational form state and webhook logic
└── assets/
    └── images/             # Directory for project images and backgrounds
✦ Setup & Installation
This project uses entirely static files and vanilla code, requiring no complex build steps or bundlers.

Clone the repository:

Bash
git clone https://github.com/yourusername/garnish.git
cd garnish
Serve locally:
You can use any local development server to run the project. If you have Python or Node installed:

VS Code: Use the "Live Server" extension.

Python: Run python -m http.server 8000

Node (npx): Run npx serve

Open in browser: Navigate to http://localhost:8000

✦ Backend Automation Setup (n8n)
The terminal contact form (scripts/terminal.js) is designed to send captured lead data (Name, Objective, Email) directly to an automation pipeline.

✦ Author
Paras Deep Singh Dhillon ---
Built for scale. Stop relying on "DM to order."