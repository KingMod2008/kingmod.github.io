const galleryItems = [
  {
    "file": "01-welcome-notice.png",
    "title": "Welcome notice",
    "number": 1,
    "category": "Interface"
  },
  {
    "file": "02-main-menu-and-motd.png",
    "title": "Main menu and MOTD",
    "number": 2,
    "category": "Interface"
  },
  {
    "file": "03-match-tools.png",
    "title": "Match tools",
    "number": 3,
    "category": "Interface"
  },
  {
    "file": "04-psynet-inspector.png",
    "title": "PsyNet inspector",
    "number": 4,
    "category": "Interface"
  },
  {
    "file": "05-invites-and-favorites.png",
    "title": "Invites and favorites",
    "number": 5,
    "category": "Interface"
  },
  {
    "file": "06-matchmaking-shield.png",
    "title": "Matchmaking shield",
    "number": 6,
    "category": "Interface"
  },
  {
    "file": "07-freeplay.png",
    "title": "Freeplay",
    "number": 7,
    "category": "Offline & TAS"
  },
  {
    "file": "08-local-world.png",
    "title": "Local world",
    "number": 8,
    "category": "Offline & TAS"
  },
  {
    "file": "09-effects.png",
    "title": "Effects",
    "number": 9,
    "category": "Offline & TAS"
  },
  {
    "file": "10-tas-controls.png",
    "title": "TAS controls",
    "number": 10,
    "category": "Offline & TAS"
  },
  {
    "file": "11-workshop-browser.png",
    "title": "Workshop browser",
    "number": 11,
    "category": "Workshop & LAN"
  },
  {
    "file": "12-installed-maps.png",
    "title": "Installed maps",
    "number": 12,
    "category": "Workshop & LAN"
  },
  {
    "file": "13-freeplay-launcher.png",
    "title": "Freeplay launcher",
    "number": 13,
    "category": "Workshop & LAN"
  },
  {
    "file": "14-server-join.png",
    "title": "Server join",
    "number": 14,
    "category": "Workshop & LAN"
  },
  {
    "file": "15-host-controls.png",
    "title": "Host controls",
    "number": 15,
    "category": "Workshop & LAN"
  },
  {
    "file": "16-physics-and-bots.png",
    "title": "Physics and bots",
    "number": 16,
    "category": "Workshop & LAN"
  },
  {
    "file": "17-player-manager.png",
    "title": "Player manager",
    "number": 17,
    "category": "Workshop & LAN"
  },
  {
    "file": "18-king-sync.png",
    "title": "King Sync",
    "number": 18,
    "category": "Workshop & LAN"
  },
  {
    "file": "19-item-browser.png",
    "title": "Item browser",
    "number": 19,
    "category": "Garage"
  },
  {
    "file": "20-item-attributes.png",
    "title": "Item attributes",
    "number": 20,
    "category": "Garage"
  },
  {
    "file": "21-item-categories.png",
    "title": "Item categories",
    "number": 21,
    "category": "Garage"
  },
  {
    "file": "22-quality-sets.png",
    "title": "Quality sets",
    "number": 22,
    "category": "Garage"
  },
  {
    "file": "23-extra-items.png",
    "title": "Extra items",
    "number": 23,
    "category": "Garage"
  },
  {
    "file": "24-trade-up-simulator.png",
    "title": "Trade-up simulator",
    "number": 24,
    "category": "Garage"
  },
  {
    "file": "25-equipped-loadouts.png",
    "title": "Equipped loadouts",
    "number": 25,
    "category": "Garage"
  },
  {
    "file": "26-custom-paint.png",
    "title": "Custom paint",
    "number": 26,
    "category": "Garage"
  },
  {
    "file": "27-boost-colors.png",
    "title": "Boost colors",
    "number": 27,
    "category": "Garage"
  },
  {
    "file": "28-custom-models.png",
    "title": "Custom models",
    "number": 28,
    "category": "Garage"
  },
  {
    "file": "29-body-transforms.png",
    "title": "Body transforms",
    "number": 29,
    "category": "Garage"
  },
  {
    "file": "30-titles-browser.png",
    "title": "Titles browser",
    "number": 30,
    "category": "Titles & visuals"
  },
  {
    "file": "31-custom-titles.png",
    "title": "Custom titles",
    "number": 31,
    "category": "Titles & visuals"
  },
  {
    "file": "32-ball-prediction.png",
    "title": "Ball prediction",
    "number": 32,
    "category": "Titles & visuals"
  },
  {
    "file": "33-prediction-settings.png",
    "title": "Prediction settings",
    "number": 33,
    "category": "Titles & visuals"
  },
  {
    "file": "34-minimap.png",
    "title": "Minimap",
    "number": 34,
    "category": "Titles & visuals"
  },
  {
    "file": "35-ball-visuals.png",
    "title": "Ball visuals",
    "number": 35,
    "category": "Titles & visuals"
  },
  {
    "file": "36-hud-colors.png",
    "title": "HUD colors",
    "number": 36,
    "category": "Titles & visuals"
  },
  {
    "file": "37-custom-modals.png",
    "title": "Custom modals",
    "number": 37,
    "category": "Titles & visuals"
  },
  {
    "file": "38-player-overlays.png",
    "title": "Player overlays",
    "number": 38,
    "category": "Titles & visuals"
  },
  {
    "file": "39-input-overlays.png",
    "title": "Input overlays",
    "number": 39,
    "category": "Titles & visuals"
  },
  {
    "file": "40-ball-textures.png",
    "title": "Ball textures",
    "number": 40,
    "category": "Textures"
  },
  {
    "file": "41-avatar-textures.png",
    "title": "Avatar textures",
    "number": 41,
    "category": "Textures"
  },
  {
    "file": "42-custom-decals.png",
    "title": "Custom decals",
    "number": 42,
    "category": "Textures"
  },
  {
    "file": "43-custom-banners.png",
    "title": "Custom banners",
    "number": 43,
    "category": "Textures"
  },
  {
    "file": "44-boost-meter-textures.png",
    "title": "Boost meter textures",
    "number": 44,
    "category": "Textures"
  },
  {
    "file": "45-camera-settings.png",
    "title": "Camera settings",
    "number": 45,
    "category": "Camera"
  },
  {
    "file": "46-cinematic-mode.png",
    "title": "Cinematic mode",
    "number": 46,
    "category": "Camera"
  },
  {
    "file": "47-camera-paths.png",
    "title": "Camera paths",
    "number": 47,
    "category": "Camera"
  },
  {
    "file": "48-training-lab.png",
    "title": "Training lab",
    "number": 48,
    "category": "Training"
  },
  {
    "file": "49-training-assists.png",
    "title": "Training assists",
    "number": 49,
    "category": "Training"
  },
  {
    "file": "50-session-analytics.png",
    "title": "Session analytics",
    "number": 50,
    "category": "Training"
  },
  {
    "file": "51-rank-display.png",
    "title": "Rank display",
    "number": 51,
    "category": "Account & tools"
  },
  {
    "file": "52-playlist-display.png",
    "title": "Playlist display",
    "number": 52,
    "category": "Account & tools"
  },
  {
    "file": "53-player-settings.png",
    "title": "Player settings",
    "number": 53,
    "category": "Account & tools"
  },
  {
    "file": "54-rocket-pass-display.png",
    "title": "Rocket Pass display",
    "number": 54,
    "category": "Account & tools"
  },
  {
    "file": "55-online-status.png",
    "title": "Online status",
    "number": 55,
    "category": "Account & tools"
  },
  {
    "file": "56-dashboard.png",
    "title": "Dashboard",
    "number": 56,
    "category": "Account & tools"
  },
  {
    "file": "57-presets.png",
    "title": "Presets",
    "number": 57,
    "category": "Account & tools"
  },
  {
    "file": "58-automation.png",
    "title": "Automation",
    "number": 58,
    "category": "Account & tools"
  },
  {
    "file": "59-feature-profiles.png",
    "title": "Feature profiles",
    "number": 59,
    "category": "Account & tools"
  },
  {
    "file": "60-ui-customization.png",
    "title": "UI customization",
    "number": 60,
    "category": "Account & tools"
  }
];
