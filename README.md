<div align="center">

# KINGMOD

**Made to be yours.**

A public showcase for the Rocket League mod: customization, training, workshop maps, camera tools, and local experimentation.

[Visit the website](https://kingmod2008.github.io/km/) · [Mod source](https://github.com/KingMod2008/KingModSourceCode) · [RLSDKGenerator](https://github.com/KingMod2008/RLSDKGenerator)

![KingMod customization](showcase/26-custom-paint.png)

</div>

> **KingMod is free and open source. If you paid anyone for this mod, you were scammed.**  
> **Signed, rlsdk**

## Explore KingMod

| Area | What you can explore |
| :--- | :--- |
| Garage | Loadouts, paint, wheels, underglow, custom models, and titles |
| Training | Checkpoints, shot presets, session analytics, and TAS controls |
| Visuals | Ball prediction, minimap, HUD, hitboxes, and input overlays |
| Workshop & LAN | Community maps, local launchers, hosting, and host controls |
| Textures & camera | Custom textures, photo mode, freecam, and camera paths |

The website includes **all 60 original screenshots**, category filters, search, and a full-size viewer with keyboard navigation. Screenshots show sample configurations, not a promise of compatibility with every game version. Local physics and host controls apply to supported offline or hosted sessions. Cosmetic/account displays do not guarantee server-side ownership or progression.

## The source

- **[KingModSourceCode](https://github.com/KingMod2008/KingModSourceCode)** — the mod source, Visual Studio solution, and build instructions.
- **[RLSDKGenerator](https://github.com/KingMod2008/RLSDKGenerator)** — generate an SDK for your target game build when updating KingMod. Patterns, offsets, hooks, and layouts still need review and testing.

This repository contains the website. It does not build the KingMod DLL.

## Run locally

No package installation or build step is required. Open `index.html`, or serve the folder:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Files

```text
index.html        Page structure and content
styles.css        Responsive red-and-black design
app.js            Search, filters, and screenshot viewer
gallery-data.js   Titles, categories, and image paths
showcase/         All 60 original screenshots
```

The page uses plain HTML, CSS, JavaScript, system fonts, and local images. It has no analytics, sign-in, or external script dependencies. For GitHub Pages, serve the root of the `main` branch in the repository's Pages settings.

## Preview

| Workshop | Training |
| :---: | :---: |
| ![Workshop browser](showcase/11-workshop-browser.png) | ![Training lab](showcase/48-training-lab.png) |

| Camera | Custom models |
| :---: | :---: |
| ![Cinematic camera](showcase/46-cinematic-mode.png) | ![Custom models](showcase/28-custom-models.png) |

## Credits

**KingMod — signed, rlsdk.** Screenshots supplied by the project author. This is an independent project, not affiliated with or endorsed by Psyonix or Epic Games. See the source repositories for their licenses and component notices.

<div align="center">
<p><strong>Don't forget Palestine! 🇵🇸</strong></p>
</div>
