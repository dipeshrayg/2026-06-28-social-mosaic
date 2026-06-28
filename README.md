# Social Mosaic: Interactive Social Network Simulator

Welcome to **Social Mosaic**, an interactive social network simulator powered by D3.js and JavaScript. This tool lets you visualize and experiment with a dynamic social network, complete with AI-driven behavior.

---

## Key Features

- **Dynamic Network Visualization**: Explore how network size and AI-driven behavior influence the structure and interactions within a social network.
- **Neon-Themed Graph Visuals**: Aesthetic graph renderings with glowing, futuristic designs on a sleek, dark interface.
- **Intuitive Controls**:
  - Adjust the **Network Size** with a slider to see how the network structure scales.
  - Toggle **AI Behavior** on and off to see artificial intelligence influence the network's dynamics.

---

## How to Run

1. Clone or download the repository to your local machine:

   ```bash
   git clone <repository_url>
   ```

2. Navigate to the project directory:

   ```bash
   cd social-mosaic
   ```

3. Open `index.html` in your web browser. No additional setup or server is required.

   ```
   You can double-click the file or drag it into a browser window.
   ```

---

## Controls

### 1. **Network Size Slider**
- **What it does**: Adjusts the size of the social network.
- **How to use**:
  - Move the slider to increase or decrease the number of nodes in the network (range: 10 to 200).
  - The graph will dynamically update to reflect the new size.
- **Visual indicator**: The current network size is displayed next to the slider.

### 2. **AI Behavior Toggle**
- **What it does**: Activates or deactivates AI-driven behaviors within the network.
- **How to use**:
  - Check or uncheck the toggle switch labeled "AI Behavior."
  - The graph visualization will update to reflect the changes in AI-driven interactions.

---

## What It Demonstrates

1. **Social Network Dynamics**: Explore how different network sizes impact the structure and connectivity of a graph.
2. **AI-Driven Behavior**: Experience how artificial intelligence can influence relationships and interactions within a simulated network.
3. **Interactive Visualization**: Experiment with real-time adjustments and see immediate visual feedback on graph structures.

---

## Technology Stack

- **HTML5**: For structuring the web interface.
- **CSS3**: For styling the app with a modern, futuristic aesthetic.
- **JavaScript**: Core logic for the simulation and event handling.
- **D3.js**: For creating dynamic and responsive graph visualizations.

---

## File Overview

### 1. `index.html`
The main entry point of the application. Sets up the layout, controls, and visualization container.

### 2. `socialNetwork.js`
Contains the core logic for the social network simulation, including network updates and AI behavior.

### 3. `visualization.js`
Handles the rendering of the graph using D3.js. Updates the visualization based on user interactions and state changes.

### 4. `README.md`
This document provides an overview of the project, instructions for running the simulator, and a description of the features and controls.

---

## Future Enhancements

- Add more interaction options, such as different types of AI behavior.
- Support for saving and loading network states.
- Advanced visual analytics, such as displaying network centrality or clustering information.

---

## License
This project is open-source and available under the [MIT License](LICENSE).

---

Enjoy exploring the Social Mosaic and building your own dynamic social networks!