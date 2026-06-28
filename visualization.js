(() => {
    // Import D3.js for visualization

    /**
     * Render the social network graph
     * @param {Array} nodes - Array of node objects representing individuals
     * @param {Array} links - Array of link objects representing relationships
     * @param {HTMLElement} container - Container element where the graph will be visualized
     */
    function renderGraph(nodes, links, container) {
        if (!container) return; // Ensure container is valid
        // Clear previous SVG if any
        d3.select(container).select('svg').remove();

        const width = container.clientWidth;
        const height = container.clientHeight;

        const svg = d3.select(container)
            .append('svg')
            .attr('width', width)
            .attr('height', height)
            .style('pointer-events', 'none');  // Improve accessibility by disabling pointer events on SVG

        const colorScale = d3.scaleOrdinal(d3.schemeCategory10);

        // Force simulation for the graph layout
        const simulation = d3.forceSimulation(nodes)
            .force('link', d3.forceLink(links).id(d => d.id).distance(50))
            .force('charge', d3.forceManyBody().strength(-300))
            .force('center', d3.forceCenter(width / 2, height / 2));

        // Draw links
        const link = svg.append('g')
            .attr('class', 'links')
            .selectAll('line')
            .data(links)
            .enter()
            .append('line')
            .attr('stroke', '#aaa')
            .attr('stroke-width', 1.5)
            .attr('stroke-opacity', 0.7);

        // Draw nodes
        const node = svg.append('g')
            .attr('class', 'nodes')
            .selectAll('circle')
            .data(nodes)
            .enter()
            .append('circle')
            .attr('r', 5)
            .attr('fill', d => colorScale(d.group))
            .on('click', (event, d) => {
                // Accessibility: Focus node on click
                d3.select(event.currentTarget).attr('class', 'focused');
            })
            .call(drag(simulation));

        // Update positions on each tick
        simulation.on('tick', () => {
            link
                .attr('x1', d => d.source.x)
                .attr('y1', d => d.source.y)
                .attr('x2', d => d.target.x)
                .attr('y2', d => d.target.y);

            node
                .attr('cx', d => d.x)
                .attr('cy', d => d.y);
        });

        // Node tooltip showing details
        node.append('title')
            .text(d => d.name);
    }

    function drag(simulation) {
        function dragstarted(event, d) {
            if (!event.active) simulation.alphaTarget(0.3).restart();
            d.fx = d.x;
            d.fy = d.y;
        }

        function dragged(event, d) {
            d.fx = event.x;
            d.fy = event.y;
        }

        function dragended(event, d) {
            if (!event.active) simulation.alphaTarget(0);
            d.fx = null;
            d.fy = null;
        }

        return d3.drag()
            .on('start', dragstarted)
            .on('drag', dragged)
            .on('end', dragended);
    }

    /**
     * Update the graph visualization with new data
     * @param {Array} nodes - Updated array of node objects
     * @param {Array} links - Updated array of link objects
     * @param {HTMLElement} container - Container element where the graph is visualized
     */
    function updateGraph(nodes, links, container) {
        renderGraph(nodes, links, container);
    }

    // Expose the renderGraph and updateGraph functions globally
    window.renderGraph = renderGraph;
    window.updateGraph = updateGraph;
})();