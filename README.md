# Robot Path Finder Game

## Overview
The Robot Path Finder is an interactive game designed to teach computational thinking to 12th-grade students. The game focuses on the four pillars of computational thinking: decomposition, pattern recognition, abstraction, and algorithmic thinking. Players will guide a robot through a grid-based environment, using various pathfinding algorithms to reach a target.

## Features
- **Grid-Based Gameplay**: Players navigate a robot on a grid, encountering obstacles and targets.
- **Pathfinding Algorithms**: Implementations of BFS, DFS, and A* algorithms allow players to explore different strategies for finding paths.
- **Educational Tutorials**: In-depth tutorials on computational thinking concepts are provided to enhance learning.
- **Interactive UI**: A user-friendly interface that allows players to input commands and visualize the robot's movements.

## Getting Started
To run the project locally, follow these steps:

1. **Clone the Repository**:
   ```
   git clone <repository-url>
   cd robot-path-finder
   ```

2. **Open the Project**:
   Open the `src/index.html` file in your web browser.

3. **Explore the Game**:
   Follow the on-screen instructions to navigate the robot and learn about computational thinking.

## Project Structure
```
robot-path-finder
├── src
│   ├── index.html
│   ├── css
│   │   └── styles.css
│   ├── js
│   │   ├── main.js
│   │   ├── game
│   │   │   ├── grid.js
│   │   │   ├── robot.js
│   │   │   ├── pathfinder.js
│   │   │   └── algorithms
│   │   │       ├── bfs.js
│   │   │       ├── dfs.js
│   │   │       └── astar.js
│   │   ├── ui.js
│   │   ├── levels
│   │   │   ├── level1.json
│   │   │   └── level2.json
│   │   └── utils.js
│   └── tutorials
│       ├── decomposition.md
│       ├── pattern-recognition.md
│       ├── abstraction.md
│       └── algorithmic-thinking.md
├── public
│   ├── favicon.svg
│   └── manifest.json
├── libs
│   └── README.md
├── tests
│   └── js
│       └── main.test.js
├── .gitignore
├── package.json
├── README.md
└── LICENSE
```

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any suggestions or improvements.

## License
This project is licensed under the MIT License. See the LICENSE file for details.