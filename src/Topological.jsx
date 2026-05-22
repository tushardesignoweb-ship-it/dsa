import React from 'react'

const Topological = () => {

    const topologicalSortDFS = (numVertices, edges) => {

        const adjList = Array.from({ length: numVertices }, () => []);
        const visited = new Set();
        const result = [];

        // Build the adjacency list
        for (const [u, v] of edges) {
            adjList[u].push(v);
        }
        console.log(adjList);

        // Recursive DFS helper function
        const dfs = (node) => {
            debugger
            if (visited.has(node)) return;
            visited.add(node);

            for (const neighbor of adjList[node]) {
                dfs(neighbor);
            }

            result.push(node); // Add node after visiting its neighbors
        };

        // Start DFS for each node
        for (let i = 0; i < numVertices; i++) {
            if (!visited.has(i)) {
                dfs(i);
            }
        }

        return result.reverse(); // Reverse the result for topological order
    };

    // Example usage
    const numVertices = 6;
    const edges = [
        [5, 2],
        [5, 0],
        [4, 0],
        [4, 1],
        [2, 3],
        [3, 1]
    ];

    // console.log(topologicalSortDFS(numVertices, edges)); // Output: [4, 5, 2, 3, 1, 0]

    const topologicalSortKahn = (numVertices, edges) => {
        const inDegree = Array(numVertices).fill(0); // Array to track in-degrees
        const adjList = Array.from({ length: numVertices }, () => []); // Adjacency list

        // Build the graph and calculate in-degrees
        for (const [u, v] of edges) {
            adjList[u].push(v); // Add edge u -> v
            inDegree[v]++; // Increase in-degree of v
        }

        const queue = []; // Queue to hold vertices with in-degree 0

        // Add all vertices with in-degree 0 to the queue
        for (let i = 0; i < numVertices; i++) {
            if (inDegree[i] === 0) {
                queue.push(i);
            }
        }

        const result = []; // To store the topological order

        // Process the queue
        while (queue.length > 0) {
            debugger
            const node = queue.shift(); // Remove a vertex with in-degree 0
            result.push(node); // Add it to the topological order

            // Reduce the in-degree of all its neighbors
            for (const neighbor of adjList[node]) {
                inDegree[neighbor]--;
                if (inDegree[neighbor] === 0) {
                    queue.push(neighbor); // If in-degree becomes 0, add to queue
                }
            }
        }

        // If result doesn't contain all vertices, there's a cycle
        if (result.length !== numVertices) {
            return "The graph contains a cycle, no topological order exists.";
        }

        return result; // Return the topological order
    };

    // Example Usage
    const numVerticesK = 6;
    const edgesK = [
        [5, 2],
        [5, 0],
        [4, 0],
        [4, 1],
        [2, 3],
        [3, 1]
    ];

    // console.log(topologicalSortKahn(numVerticesK, edgesK)); // Output: [5, 4, 2, 3, 1, 0] (or any valid topological order)

    function hasCycleKahn(n, edges) {
        const inDegree = new Array(n).fill(0); // Array to store in-degrees
        const graph = Array.from({ length: n }, () => []); // Adjacency list

        // Step 1: Build the graph and calculate in-degrees
        for (const [u, v] of edges) {
            graph[u].push(v);
            inDegree[v]++;
        }

        console.log(graph);
        console.log(inDegree);


        // Step 2: Add nodes with in-degree 0 to the queue
        const queue = [];
        for (let i = 0; i < n; i++) {
            if (inDegree[i] === 0) {
                queue.push(i);
            }
        }

        let processedCount = 0;

        // Step 3: Process nodes in the queue
        while (queue.length > 0) {
            debugger
            const current = queue.shift();
            processedCount++;

            for (const neighbor of graph[current]) {
                inDegree[neighbor]--;
                if (inDegree[neighbor] === 0) {
                    queue.push(neighbor);
                }
            }
        }

        // Step 4: Check for cycles
        return processedCount !== n;
    }

    // Example Usage
    const n = 4; // Number of nodes
    const edgestk = [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 1], // Cycle here: 1 -> 2 -> 3 -> 1
    ];

    //   console.log(hasCycleKahn(n, edgestk)); // Output: true


    const canFinish = (numCourses, prerequisites) => {
        const inDegree = Array(numCourses).fill(0); // Array to store in-degrees
        const adjList = Array.from({ length: numCourses }, () => []); // Adjacency list

        // Build the graph and calculate in-degrees
        for (const [course, pre] of prerequisites) {
            adjList[pre].push(course);
            inDegree[course]++;
        }

        const queue = []; // Queue to store courses with no prerequisites

        // Add all courses with in-degree 0 to the queue
        for (let i = 0; i < numCourses; i++) {
            if (inDegree[i] === 0) queue.push(i);
        }

        console.log(queue);


        const order = []; // Store the topological order

        // Process the queue
        while (queue.length > 0) {
            debugger
            const course = queue.shift();
            order.push(course);

            for (const neighbor of adjList[course]) {
                inDegree[neighbor]--; // Reduce the in-degree of neighbors
                if (inDegree[neighbor] === 0) {
                    queue.push(neighbor); // Add to queue if in-degree becomes 0
                }
            }
        }

        // If we processed all courses, return the order; otherwise, there's a cycle
        return order.length === numCourses ? order : false;
    };

    // Example Usage
    const numCourses = 4;
    const prerequisites = [[1, 0], [2, 1], [3, 2]];

    // console.log(canFinish(numCourses, prerequisites)); // Output: [0, 1, 2, 3]

    const eventualSafeStates = (grid, n) => {
        // Step 1: Build the reversed graph and calculate in-degrees
        const revAdjList = Array.from({ length: n }, () => []);
        const inDegree = Array(n).fill(0);

        for (let u = 0; u < grid.length; u++) {
            for (const v of grid[u]) {
                revAdjList[v].push(u); // Reverse the edge
                inDegree[u]++;         // Increment in-degree for the original node
            }
        }

        // Step 2: Initialize the queue with nodes having in-degree 0 (terminal nodes)
        const queue = [];
        for (let i = 0; i < n; i++) {
            if (inDegree[i] === 0) {
                queue.push(i);
            }
        }
        console.log(inDegree);

        // Step 3: Perform BFS to process the reversed graph
        const safeNodes = new Set();
        while (queue.length > 0) {
            const node = queue.shift();
            safeNodes.add(node);

            for (const neighbor of revAdjList[node]) {
                inDegree[neighbor]--;
                if (inDegree[neighbor] === 0) {
                    queue.push(neighbor);
                }
            }
        }

        // Step 4: Sort the safe nodes for the output
        return Array.from(safeNodes).sort((a, b) => a - b);
    };

    // Example Input
    const sGrid = [
        [1, 2],   // Node 0 points to 1, 2
        [2, 3],   // Node 1 points to 2, 3
        [5],      // Node 2 points to 5
        [0],      // Node 3 points to 0
        [5],      // Node 4 points to 5
        [],       // Node 5 points to no one (terminal node)
        []        // Node 6 points to no one (terminal node)
    ];

    // Example Usage
    // console.log(eventualSafeStates(sGrid, 7)); // Output: [5, 6, 4]


    const shortestPathUsingTopo = (grid, n, source) => {
        const adjList = Array.from({ length: n }, () => []); // Create adjacency list
    
        // Build adjacency list
        for (const [u, v, w] of grid) {
            adjList[u].push([v, w]); // Add edge u -> v with weight w
        }
    
        // Step 1: Perform Topological Sort
        const visited = Array(n).fill(false); // To track visited nodes
        const stack = []; // Topological stack
    
        const dfs = (node) => {
            visited[node] = true;
    
            for (const [neighbor] of adjList[node]) {
                if (!visited[neighbor]) {
                    dfs(neighbor);
                }
            }
    
            stack.push(node); // Push node after visiting all neighbors
        };
    
        for (let i = 0; i < n; i++) {
            if (!visited[i]) {
                dfs(i); // Perform DFS for unvisited nodes
            }
        }
    
        const topoOrder = stack.reverse(); // Reverse stack for topological order
    
        console.log(topoOrder);
    
        // Step 2: Initialize distances
        const dist = Array(n).fill(Infinity);
        dist[source] = 0; // Distance to the source is 0
    
        // Step 3: Relax edges in topological order
        for (const node of topoOrder) {
            if (dist[node] !== Infinity) { // Only process reachable nodes
            debugger    
                for (const [neighbor, weight] of adjList[node]) {
                    if (dist[node] + weight < dist[neighbor]) {
                        dist[neighbor] = dist[node] + weight;
                    }
                }
            }
        }
    
        return dist; // Return shortest distances from source to all nodes
    };
    
    const shGrid = [
        [0, 1, 2],
        [0, 4, 1],
        [4, 2, 2],
        [1, 2, 3],
        [2, 3, 6],
        [4, 5, 4],
        [5, 3, 1],
    ];
    
    const sourceNode = 0;
    console.log(shortestPathUsingTopo(shGrid, 6, sourceNode));
    
    return (
        <div>Topological</div>
    )
}

export default Topological;