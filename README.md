# Nova Player

<p align="center">
  <img src="https://img.shields.io/badge/Nova-Player-8B5CF6?style=for-the-badge&logo=electron&logoColor=white" alt="Nova Player">
</p>

<p align="center">
  <strong>A modern, powerful media player built to rethink the desktop media experience.</strong>
</p>

<p align="center">
  Nova aims to combine the playback power users expect from traditional media players
  with a beautiful, intuitive, and modern interface.
</p>

<p align="center">
  <a href="#features">Features</a>
  •
  <a href="#roadmap">Roadmap</a>
  •
  <a href="#development">Development</a>
  •
  <a href="#contributing">Contributing</a>
</p>

---

## ✨ Why Nova?

Media players have become incredibly capable, but powerful doesn't always mean pleasant.

Nova is being built around a simple idea:

> **Your media player should get out of your way.**

Nova focuses on combining:

- 🎬 Powerful media playback
- ⚡ Fast and responsive performance
- 🎨 A modern desktop interface
- 📚 Organized media libraries
- 🔎 Fast media discovery
- ⌨️ Excellent keyboard controls
- 🧩 Extensibility
- 🛠️ Useful tools for power users
- 🌌 A clean, distraction-free experience

Nova isn't trying to be another skin over an existing media player.

It's being designed as a new media experience from the ground up.

---

## 🚧 Project Status

> **Nova is currently in active development.**

The project is in its early foundation stage.

The current version focuses on establishing the desktop application architecture, user interface, media opening, basic playback, drag-and-drop functionality, and playback controls.

Many of the advanced features listed in the roadmap are **planned but not implemented yet**.

---

## 🎯 Features

### Currently available

- [X] Electron desktop application
- [X] React-based UI
- [X] Modern dark interface
- [X] Open media files
- [X] Open media folders
- [X] Drag & drop media
- [X] Basic video playback
- [X] Play / pause
- [X] Seek controls
- [X] Volume controls
- [X] Mute
- [X] Fullscreen
- [X] Keyboard shortcuts
- [X] Playback queue
- [X] Recently opened media
- [X] Basic responsive layout

### In development

- [ ] Native media playback engine
- [ ] FFmpeg integration
- [ ] Hardware accelerated decoding
- [ ] Advanced subtitle support
- [ ] Multiple audio tracks
- [ ] Multiple subtitle tracks
- [ ] Chapters
- [ ] Playback speed controls
- [ ] Audio synchronization
- [ ] Subtitle synchronization
- [ ] Media metadata
- [ ] Thumbnail generation

### Planned

- [ ] Media library
- [ ] Automatic media scanning
- [ ] Watch history
- [ ] Continue watching
- [ ] Favorites
- [ ] Smart playlists
- [ ] Advanced search
- [ ] Network streams
- [ ] Network shares
- [ ] External subtitle files
- [ ] Subtitle downloading
- [ ] Audio visualizer
- [ ] Scene preview
- [ ] Picture-in-picture
- [ ] HDR support
- [ ] Plugin / extension system
- [ ] Remote control
- [ ] Media server functionality
- [ ] Cross-device synchronization

---

## 🧠 Design Philosophy

Nova is built around several principles.

### 1. Powerful without being complicated

Advanced features shouldn't require users to understand dozens of technical settings.

### 2. Modern by default

The interface should feel like a modern desktop application rather than software designed decades ago.

### 3. Local-first

Your media should remain yours.

Nova is designed primarily around local media and user-controlled data.

### 4. Fast

Opening the application, finding media, and starting playback should feel instantaneous.

### 5. Keyboard friendly

Power users should be able to control Nova without constantly reaching for the mouse.

### 6. Extensible

Nova should eventually provide a foundation for plugins, integrations, and advanced workflows.

---

# 🖥️ Tech Stack

Nova currently uses:

| Technology   | Purpose                     |
| ------------ | --------------------------- |
| React        | User interface              |
| Vite         | Frontend tooling            |
| Electron     | Desktop application         |
| JavaScript   | Application logic           |
| Lucide React | Interface icons             |
| CSS          | UI styling                  |
| Node.js      | Desktop/backend integration |

The playback architecture will evolve as Nova moves toward a more capable native media engine.

---

# 📁 Project Structure

```text
Nova Player/
│
├── electron/
│   ├── main.js
│   └── preload.js
│
├── src/
│   ├── components/
│   │   ├── Home.jsx
│   │   ├── MediaCard.jsx
│   │   ├── Player.jsx
│   │   ├── Sidebar.jsx
│   │   └── TopBar.jsx
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── public/
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```
