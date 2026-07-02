# MAN.DEV — Spatial 3D Portfolio

A fully spatial React Three Fiber portfolio for Mohammad Ahsan Naseer. Every
section, the logo, the menu, the skill bars, and the light switch are real
3D meshes living inside one `<Canvas>` — not HTML overlays.

## Run it

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

## Wire up the contact form (optional)

1. Create a Supabase project.
2. Create a `messages` table:
   ```sql
   create table messages (
     id uuid primary key default gen_random_uuid(),
     name text,
     contact text,
     message text,
     created_at timestamptz default now()
   );
   ```
3. Copy `.env.example` to `.env` and fill in your project URL + anon key.

Without a `.env`, the form still works in the UI but logs a console warning
instead of writing to a database.

## Two honest exceptions to "no 2D DOM"

Everything visual — text, buttons, the menu, the skill gauges, the carousel —
is a real mesh in world space, lit and shadowed like anything else in the
scene. Two things are structurally impossible to do in pure WebGL, so this
build handles them the way most production R3F sites do instead of faking it:

- **The contact form's text inputs.** Capturing a keyboard and rendering a
  text caret requires an actual DOM `<input>`. `Contact.jsx` uses drei's
  `<Html transform>` to portal three real fields onto the glass panel mesh —
  they inherit the panel's position, rotation and scale, so they read as part
  of the 3D object, not an overlay on top of it.
- **The boot loader.** A one-second loading screen shown before the WebGL
  context has mounted anything — there's nothing to render loading state
  *in* yet, so it's a plain styled `<div>` that unmounts once the scene is up.

Everything else — nav, logo, CTAs, skill display, timeline, socials — is
genuine 3D geometry.

## What you'll want to customize

- `public/assets/profile.jpg` — replace with a higher-res headshot if you
  have one; the one included was pulled from your upload.
- `src/sections/Introduction.jsx` — the Fiverr/LinkedIn URLs are placeholders
  (`fiverr.com`, `linkedin.com`). Swap in your actual profile links.
- `src/sections/TeamFooter.jsx` — same for the six social links.
- `src/three/Logo3D.jsx` — loads a bundled Three.js typeface from a CDN for
  the extruded `<> MAN.DEV` wordmark. Swap `FONT_URL` for a custom
  `.typeface.json` (convert any font at [gero3d.com/facetype](https://gero3d.com/facetype))
  if you want a different display face.

## Structure

```
src/
  three/          scene-level 3D systems (camera rig, particles, cursor, menu, logo, switch)
  sections/        the six content modules, each a positioned group in world space
  context/         theme (lighting/materials) + nav (active section, camera flight) state
  lib/             design tokens + Supabase client
```

## Performance notes

- Particle count and DPR auto-scale down via `<PerformanceMonitor>` if the
  frame rate drops.
- Skill cylinders and the experience timeline light only animate while their
  section is active, to avoid animating off-screen geometry.
