# Menu and collection-surface polish

This phase covers the non-gameplay surfaces visible in the owner screenshots: landing, campaign,
bestiary and settings. It keeps the fixed-step simulation and Phaser battlefield untouched.

## Implementation

- Landing uses the approved local swallow portrait, a compact three-point product story and a real
  favicon instead of relying on the CSS-only mascot illustration.
- Campaign nodes use local portraits for unlocked levels, a drawn lock for gated levels, level context,
  chapter progress and connectors without adding permanent graph axes.
- Bestiary uses local enemy/defender art, separates entries by group and provides a keyboard-friendly
  filter state.
- Settings groups local preferences into an illustrated panel, keeps the local-save boundary visible,
  and exposes an explicit confirmation before resetting progress.
- The app shell adds a skip link and keeps all routes navigable through the existing React Router shell.

## Acceptance

- Existing routes and save behavior remain intact.
- No remote asset or new dependency is introduced.
- Landing, campaign, bestiary and settings render their local art without failed `/assets/` responses.
- Campaign and bestiary controls expose readable active/focus states.
- Settings reset is recoverable behind browser confirmation and returns to the validated default save.
- Browser screenshots cover desktop menu surfaces and a mobile settings layout.
