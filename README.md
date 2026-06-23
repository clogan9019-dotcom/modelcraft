# 🎨 ModelCraft

**3D Character Modeling & Animation Tool with AI Assistance**

A desktop application for creating 3D character models with skeleton rigging, keyframe animation, and AI-powered assistance from a local Ollama model.

## Features

### 🎭 Character Creation
- **Body Parts Library** - Head, Torso, Arms, Legs, Extras (hair, weapons, etc.)
- **Primitive Shapes** - Sphere, Box, Cylinder, Cone, Capsule
- **Color Customization** - Per-part coloring with material options

### 🦴 Skeleton & Rigging
- **18-Bone Skeleton** - Full body rig (spine, head, arms, legs)
- **Auto-Rig** - One-click alignment of parts to skeleton
- **Bone Visualization** - Toggle skeleton view with joint markers

### 🎬 Animation
- **Keyframe System** - Add keyframes at any point
- **Playback Controls** - Play, Pause, Step Forward/Back
- **Export Animations** - Save animations as JSON

### 🤖 AI Assistant (14B)
- **Local Ollama Integration** - Uses your Qwen2.5-Coder-14B model
- **Pose Suggestions** - Ask for poses and animations
- **Character Design Help** - Get creative suggestions

### 💾 Export
- **JSON Export** - Save full character data
- **Animation Export** - Save animation keyframes
- **GLTF Support** - (Requires additional library)

## Installation

### Prerequisites
- Node.js 16+
- Ollama running with `Qwen2.5-Coder-14B-Instruct-abliterated:latest`

### Setup
```bash
cd modelcraft
npm install
npm start
```

## Controls

| Key | Action |
|-----|--------|
| G | Toggle Grid |
| W | Toggle Wireframe |
| S | Toggle Skeleton |
| Delete | Remove Selected Part |
| H | Help |

## Mouse
- **Drag** - Rotate camera
- **Scroll** - Zoom in/out

## Interface

```
┌────────────────────────────────────────────────────────────┐
│ 🎨 ModelCraft                                              │
├──────────┬─────────────────────────────┬───────────────────┤
│ PARTS    │                             │ AI ASSISTANT      │
│          │     3D VIEWPORT             │                   │
│ Head     │                             │ [Ask AI]          │
│ Torso    │    [Character Display]      │                   │
│ Arms     │                             │ PROPERTIES        │
│ Legs     │                             │ Position X/Y/Z    │
│ Extras   │                             │ Rotation          │
│          │                             │ Color             │
│          ├─────────────────────────────┤                   │
│          │ 🎬 TIMELINE                 │ EXPORT            │
│          │ [keyframes...]              │ [Save]            │
└──────────┴─────────────────────────────┴───────────────────┘
```

## Models Used

- **AI Assistant**: `Qwen2.5-Coder-14B-Instruct-abliterated:latest`

## License

MIT
