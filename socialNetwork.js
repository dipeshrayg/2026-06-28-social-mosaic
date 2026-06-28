// socialNetwork.js
// Handles the core simulator logic for generating network structures and simulating AI-driven behavior

// A global variable to hold the current network state
const socialNetwork = {
    nodes: [],
    links: []
};

/**
 * Generate a random social network structure.
 * @param {number} size - Number of nodes in the network.
 */
function generateNetwork(size) {
    const nodes = [];
    const links = [];

    // Create nodes
    for (let i = 0; i < size; i++) {
        nodes.push({ id: i, name: `User ${i}`, friends: [] });
    }

    // Create random links between nodes
    for (let i = 0; i < size; i++) {
        const numOfConnections = Math.floor(Math.random() * 4) + 1; // Each node has 1-4 connections
        for (let j = 0; j < numOfConnections; j++) {
            const targetIndex = Math.floor(Math.random() * size);
            if (i !== targetIndex && !nodes[i].friends.includes(targetIndex)) {
                nodes[i].friends.push(targetIndex);
                nodes[targetIndex].friends.push(i);
                links.push({ source: i, target: targetIndex });
            }
        }
    }

    // Update the global social network structure
    socialNetwork.nodes = nodes;
    socialNetwork.links = links;

    console.log("Generated network:", { nodes, links });
}

/**
 * Simulate AI-driven behavior on the social network.
 * @param {boolean} isEnabled - Whether AI-driven behavior is enabled.
 */
function simulateAIBehavior(isEnabled) {
    if (isEnabled) {
        // Example AI behavior: Randomly increase the number of connections for a random node
        const randomNodeIndex = Math.floor(Math.random() * socialNetwork.nodes.length);
        const randomNode = socialNetwork.nodes[randomNodeIndex];

        // Create a random new connection if possible
        const potentialTargets = socialNetwork.nodes.filter(
            (node) => node.id !== randomNode.id && !randomNode.friends.includes(node.id)
        );

        if (potentialTargets.length > 0) {
            const newFriend = potentialTargets[Math.floor(Math.random() * potentialTargets.length)];
            randomNode.friends.push(newFriend.id);
            newFriend.friends.push(randomNode.id);
            socialNetwork.links.push({ source: randomNode.id, target: newFriend.id });
        }

        console.log(`AI added a new connection for User ${randomNode.id}`);
    }

    // You can add more advanced AI behaviors here (e.g., clustering, group dynamics, etc.)
}

/**
 * Function to initialize the simulator.
 * @param {number} initialSize - The initial size of the network.
 * @param {HTMLElement} container - The container element for the visualization.
 */
function initializeSimulator(initialSize, container) {
    generateNetwork(initialSize);
    window.renderGraph(socialNetwork.nodes, socialNetwork.links, container);
}

/**
 * Function to handle updates to the network size.
 * @param {number} newSize - The new size of the network.
 */
function updateNetworkSize(newSize) {
    generateNetwork(newSize);
    window.renderGraph(socialNetwork.nodes, socialNetwork.links);
}

/**
 * Function to toggle AI-driven behavior.
 * @param {boolean} isEnabled - Whether to enable or disable AI-driven behavior.
 */
function toggleAIBehavior(isEnabled) {
    if (isEnabled) {
        // Start AI behavior simulation interval
        if (!socialNetwork.aiInterval) {
            socialNetwork.aiInterval = setInterval(() => {
                simulateAIBehavior(true);
                window.renderGraph(socialNetwork.nodes, socialNetwork.links);
            }, 1000); // Update every second
        }
    } else {
        // Stop AI behavior simulation interval
        if (socialNetwork.aiInterval) {
            clearInterval(socialNetwork.aiInterval);
            socialNetwork.aiInterval = null;
        }
    }
}

// Export functions to be used globally by index.html
window.initializeSimulator = initializeSimulator;
window.updateNetworkSize = updateNetworkSize;
window.toggleAIBehavior = toggleAIBehavior;