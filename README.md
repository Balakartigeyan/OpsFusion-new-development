# OpsFusion 🏭
### The heartbeat of your industrial operations.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg) ![License](https://img.shields.io/badge/license-MIT-green.svg) ![Status](https://img.shields.io/badge/status-active-success.svg)

**OpsFusion** isn't just a dashboard; it's clarity in a complex world. Designed specifically for the high-stakes environment of **Vale Malaysia** mining and port facilities, it transforms raw industrial data into actionable wisdom. We bridge the gap between massive machinery—Stacker Reclaimers, Ship Loaders, Conveyors—and the humans who operate them.

---

## 🌟 Why OpsFusion?

In the industrial world, downtime costs millions and safety is non-negotiable. OpsFusion was built to solve the "data overload, insight poor" problem.

- **For Operators**: See what matters, right now. No noise, just signal.
- **For Engineers**: Deep dive into trends without drowning in spreadsheets.
- **For Everyone**: A safer, smarter way to work.

## ✨ Key Features

### 🧠 OpsFusion AI Assistant
*Your indefatigable operational partner.*

Unlike generic chatbots, OpsFusion AI is an industrial-grade assistant trained on the specific operational logic of Vale's facilities. It supports operators by:
- **Explaining Equipment Behavior**: Translating complex sensor patterns into clear text.
- **Safety First**: Prioritizing safety procedures and alarm context above all else.
- **Troubleshooting**: Providing logic-based guidance for conveyors, motors, and systems.
- **No Guesswork**: It is programmed to be factual, concise, and never hallucinate sensor values.

> *"What's the temperature trend on Motor 3?"* — Asked by an operator.
> *"Motor 3 is running at 75°C, steady for the last hour. Within normal operating limits."* — Answered by OpsFusion.

### 👁️ Real-Time Visualization
Watch your facility breathe. We use high-performance WebSockets to stream live data from **ABB System 800xA**, visualizing:
- **Equipment Status**: Online/Offline, Warning, Critical.
- **Live Metrics**: Amps, RPM, Temperature, Vibration.
- **Port Operations**: Ship Loader/Unloader activity in real-time.

### 🛡️ Enterprise-Grade Security
Built for the enterprise environment.
- **ISO 27001 Compliant**: User management and authentication.
- **Role-Based Access**: Granular control over who sees what.

---

## 🛠️ Built With

We chose a stack that is as reliable as the steel we monitor.

### **Frontend** (Client)
- **React 18 + TypeScript**: For a UI that doesn't crash.
- **Vite**: Lightning-fast performance.
- **Tailwind CSS + shadcn/ui**: Specifically customized for high-contrast industrial readability.
- **Bytez.js**: Client-side AI interactions.

### **Backend** (Server)
- **Node.js + Express**: The robust API layer.
- **Python (AI Service)**: Handling heavy operational logic.
- **PostgreSQL**: The single source of truth for historical data.
- **Real-time**: Custom WebSocket implementation for sub-second updates.

---

## 🚀 Getting Started

Ready to run OpsFusion locally?

### Prerequisites
- Node.js (v20+)
- PostgreSQL
- Python 3.10+ (for backend services)

### Quick Start

1.  **Clone the repo**
    ```bash
    git clone https://github.com/your-org/opsfusion.git
    cd opsfusion
    ```

2.  **Install everything**
    ```bash
    # Install root and frontend/server dependencies
    npm install
    ```

3.  **Configure Environment**
    Copy `.env.example` to `.env` and add your database credentials.
    ```env
    DATABASE_URL="postgresql://user:password@localhost:5432/opsfusion"
    ```

4.  **Ignition**
    ```bash
    npm run dev
    ```
    This launches both the frontend and backend services in development mode.

---

## 🤝 Contributing

We believe the best tools are built together. Whether you're fixing a typo or refactoring the WebSocket layer, we welcome your help.

1.  **Fork** the project.
2.  **Branch** out (`git checkout -b feature/CoolNewThing`).
3.  **Commit** your brilliance.
4.  **Push** and open a **Pull Request**.

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---
*Built with ❤️ and ☕ for Vale Malaysia.*
