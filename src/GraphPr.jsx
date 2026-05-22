import React from 'react'

const GraphPr = () => {
    const vertices = 5;
    const edges = [
        [0, 1],
        [0, 4],
        [1, 2],
        [1, 3],
        [1, 4],
        [2, 3],
        [3, 4],
    ];

    const adjacencyList = Array.from({ length: vertices }, () => []);
    // console.log(adjacencyList);

    edges.forEach(([u, v]) => {
        adjacencyList[u].push(v);
        adjacencyList[v].push(u);
    });

    const adjacencyMatrix = Array.from({ length: vertices }, () => Array(vertices).fill(0));
    edges.forEach(([u, v]) => {
        adjacencyMatrix[u][v] = 1;
        adjacencyMatrix[v][u] = 1; // Assuming undirected graph
    });

    // console.log(adjacencyList);


    // DFS

    // Input: Graph definition
    const verticesDfs = 4;
    const edgesDfs = [
        [1, 2],
        [0, 1],
        [0, 2],
        [2, 3],
    ];

    // Create an adjacency list
    const graph = Array.from({ length: verticesDfs }, () => []);
    edgesDfs.forEach(([u, v]) => {
        graph[u].push(v);
        graph[v].push(u); // Since it's an undirected graph
    });

    // DFS function
    function dfs(start) {
        const visited = new Array(verticesDfs).fill(false); // Track visited nodes
        const dfsList = []; // Li
        //  turn; // Skip already visited nodes
            visited[node] = true;
            dfsList.push(node); // Add node to DFS list

            // Visit all neighbors
            for (const neighbor of graph[node]) {
                traverse(neighbor);
            }
        }

        traverse(start);
        return dfsList;
    }

    // Starting DFS from vertex 0
    // const dfsTraversal = dfs(0);
    // console.log("DFS Traversal List:", dfsTraversal);

    function bfs(graph, start) {
        debugger
        // Initialize visited array (1-based index for graph nodes)
        const visited = [];
        for (let i = 0; i < graph.length; i++) visited.push(false);


        // Initialize queue (manually simulate a queue with array push and index tracking)
        const queue = [];
        let front = 0; // Queue front pointer

        // Start BFS from the given start node
        visited[start] = true;
        queue.push(start);

        const result = []; // To store the BFS traversal order

        while (front < queue.length) {
            const current = queue[front]; // Get the current node
            front++; // Move the queue front pointer
            result.push(current);

            // Explore all neighbors of the current node
            for (let i = 0; i < graph[current].length; i++) {
                const neighbor = graph[current][i];
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    queue.push(neighbor); // Enqueue unvisited neighbors
                }
            }
        }

        // return result; // Return the traversal order
    }

    const graphBfs = [
        [],
        [2, 3],
        [1, 4],
        [1, 4],
        [2, 3]
    ];


    // const traversal = bfs(graphBfs, 1);
    // console.log("BFS Traversal Order:", traversal);

    const floodFill = (image, sr, sc, newColor) => {
        const rows = image.length;
        const cols = image[0].length;
        const startColor = image[sr][sc];

        const dfs = (r, c) => {
            // debugger
            if (r < 0 || c < 0 || r >= rows || c >= cols || image[r][c] !== startColor) return;

            image[r][c] = newColor;

            dfs(r - 1, c);
            dfs(r + 1, c);
            dfs(r, c - 1);
            dfs(r, c + 1);
        };

        if (startColor !== newColor) dfs(sr, sc);

        return image;
    }

    const image = [
        [1, 1, 1,],
        [1, 1, 0],
        [1, 0, 1]
    ];

    const sr = 1, sc = 1, newColor = 2;

    //   console.log(floodFill(image, sr, sc, newColor));

    const findPaths = (graph) => {
        const target = graph.length - 1;
        const result = [];
        const path = [];

        function dfs(node) {
            debugger
            path.push(node); // Add current node to the path
            if (node === target) {
                result.push([...path]); // Store a copy of the path
            } else {
                for (const neighbor of graph[node]) {
                    dfs(neighbor); // Recurse for neighbors
                }
            }
            path.pop(); // Backtrack
        }
        dfs(0); // Start DFS from node 0
        return result; // Return all paths
    }

    const graphPaths = [
        [1, 2],
        [3],
        [3],
        [],
    ];

    // console.log(findPaths(graphPaths));

    const findNearestZero = (matrix) => {
        const rows = matrix.length;
        const cols = matrix[0].length;
        const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];
        const queue = [];
        const distances = Array.from({ length: rows }, () => Array(cols).fill(Infinity));

        // Initialize the queue with all 0 cells and set their distance to 0
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (matrix[r][c] === 0) {
                    queue.push([r, c]);
                    distances[r][c] = 0;
                }
            }
        }

        console.log(distances, queue);

        // BFS to calculate distances
        while (queue.length > 0) {
            debugger

            const [r, c] = queue.shift();

            for (const [dr, dc] of directions) {
                const nr = r + dr;
                const nc = c + dc;

                // Check bounds and whether the new distance is shorter
                if (nr >= 0 && nc >= 0 && nr < rows && nc < cols) {
                    if (distances[nr][nc] > distances[r][c] + 1) {
                        distances[nr][nc] = distances[r][c] + 1;
                        queue.push([nr, nc]);
                    }
                }
            }
        }

        return distances;
    };

    // Example Usage:
    // const result = findNearestZero([
    //     [0, 0, 0],
    //     [0, 1, 0],
    //     [1, 1, 1],
    // ]);

    // console.log(result);

    const surroundedRegions = (graph) => {
        const rows = graph.length;
        const cols = graph[0].length;

        function dfs(row, col) {
            if (row < 0 || row >= rows || col < 0 || col >= cols || graph[row][col] !== 'O') {
                return;
            }

            // Mark the cell as temporarily safe
            graph[row][col] = '#';

            // Recursively mark neighboring cells
            dfs(row - 1, col); // Up
            dfs(row + 1, col); // Down
            dfs(row, col - 1); // Left
            dfs(row, col + 1); // Right
        }

        // Start DFS from all border cells that contain "O"
        for (let r = 0; r < rows; r++) {
            if (graph[r][0] === 'O') dfs(r, 0); // Left border
            if (graph[r][cols - 1] === 'O') dfs(r, cols - 1); // Right border
        }

        for (let c = 0; c < cols; c++) {
            if (graph[0][c] === 'O') dfs(0, c); // Top border
            if (graph[rows - 1][c] === 'O') dfs(rows - 1, c); // Bottom border
        }
        console.log(graph);

        // Convert all remaining "O" to "X", and all "#" back to "O"
        // for (let r = 0; r < rows; r++) {
        //     for (let c = 0; c < cols; c++) {
        //         if (graph[r][c] === 'O') {
        //             graph[r][c] = 'X'; // Surrounded regions
        //         } else if (graph[r][c] === '#') {
        //             graph[r][c] = 'O'; // Border-connected regions
        //         }
        //     }
        // }

        return graph;
    };

    const srGraph = [
        ['X', 'X', 'X', 'X'],
        ['X', 'O', 'O', 'X'],
        ['X', 'X', 'O', 'X'],
        ['X', 'O', 'X', 'X'],
    ];

    // console.log(surroundedRegions(srGraph));

    const wallsAndGates = (grid) => {
        const rows = grid.length;
        const cols = grid[0].length;

        const directions = [
            [0, 1],  // Right
            [0, -1], // Left
            [1, 0],  // Down
            [-1, 0]  // Up
        ];

        const queue = [];

        // Add all gates (0s) to the queue
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (grid[r][c] === 0) {
                    queue.push([r, c]);
                }
            }
        }


        // Perform BFS from all gates
        while (queue.length > 0) {
            const [row, col] = queue.shift();

            for (const [dr, dc] of directions) {
                // debugger
                const newRow = row + dr;
                const newCol = col + dc;

                // Check bounds and whether the cell is an 'INF' room

                if (
                    newRow >= 0 && newRow < rows &&
                    newCol >= 0 && newCol < cols &&
                    grid[newRow][newCol] === 'INF'
                ) {
                    grid[newRow][newCol] = grid[row][col] + 1; // Update distance
                    queue.push([newRow, newCol]); // Add to queue for further BFS
                }
            }
        }

        return grid;
    };

    // Test Case
    const wgGraph = [
        ['INF', -1, 0, 'INF'],
        ['INF', 'INF', 'INF', -1],
        ['INF', -1, 'INF', -1],
        [0, -1, 'INF', 'INF'],
    ];

    // console.log(wallsAndGates(wgGraph));

    const connectedRegions = (graph) => {
        const rows = graph.length;
        const cols = graph[0].length;

        const directions = [
            [0, 1],  // Right
            [0, -1], // Left
            [1, 0],  // Down
            [-1, 0], // Up
        ];

        const visited = new Set();
        const result = [];

        const bfs = (startRow, startCol) => {
            const queue = [[startRow, startCol]];
            const region = [];
            visited.add(`${startRow},${startCol}`);

            while (queue.length > 0) {
                const [row, col] = queue.shift();
                region.push([row, col]);

                for (const [dr, dc] of directions) {
                    const newRow = row + dr;
                    const newCol = col + dc;

                    // Check bounds and if the cell is part of the current region
                    if (
                        newRow >= 0 && newRow < rows &&
                        newCol >= 0 && newCol < cols &&
                        graph[newRow][newCol] === 1 &&
                        !visited.has(`${newRow},${newCol}`)
                    ) {
                        queue.push([newRow, newCol]);
                        visited.add(`${newRow},${newCol}`);
                    }
                }
            }

            return region;
        };


        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (graph[r][c] === 1 && !visited.has(`${r},${c}`)) {
                    // Start a new BFS for a connected region
                    result.push(bfs(r, c));
                }
            }
        }

        console.log(visited)
        return result;
    };

    const gridC = [
        [1, 1, 0, 0],
        [0, 1, 0, 1],
        [0, 0, 1, 1],
        [1, 0, 0, 1],
    ];

    // console.log(connectedRegions(gridC))
    const zombiesInvasion = (grid) => {
        const rows = grid.length;
        const cols = grid[0].length;

        const directions = [
            [1, 0],  // Down
            [0, 1],  // Right
            [0, -1], // Left
            [-1, 0], // Up
        ];

        let queue = [];
        let humanCount = 0;
        let time = 0;

        // Initialize the queue with zombies and count humans
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (grid[r][c] === 1) {
                    queue.push([r, c]);
                } else if (grid[r][c] === 0) {
                    humanCount++;
                }
            }
        }

        // Edge case: No humans to infect
        if (humanCount === 0) return 0;

        // Perform BFS to spread infection
        while (queue.length > 0 && humanCount > 0) {
            let size = queue.length;

            for (let i = 0; i < size; i++) {
                debugger
                const [row, col] = queue.shift();

                for (const [dr, dc] of directions) {
                    const newRow = row + dr;
                    const newCol = col + dc;

                    if (
                        newRow >= 0 && newRow < rows &&
                        newCol >= 0 && newCol < cols &&
                        grid[newRow][newCol] === 0
                    ) {
                        grid[newRow][newCol] = 1; // Infect human
                        queue.push([newRow, newCol]); // Add new zombie to the queue
                        humanCount--; // Decrease human count
                    }
                }

            }

            // Increment time after processing all current zombies
            time++;
        }

        return humanCount === 0 ? time : -1; // Return -1 if some humans remain uninfected
    };

    // Example Input
    const zGrid = [
        [0, 1, 0],
        [0, 0, 0],
        [0, 0, 1],
    ];

    // console.log(zombiesInvasion(zGrid))

    const countBorderConnectedLands = (grid) => {
        const rows = grid.length;
        const cols = grid[0].length;

        const directions = [
            [1, 0],   // Down
            [-1, 0],  // Up
            [0, 1],   // Right
            [0, -1],  // Left
        ];

        const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
        let count = 0;

        // Helper function for BFS
        const bfs = (row, col) => {
            const queue = [[row, col]];
            visited[row][col] = true;

            while (queue.length > 0) {
                const [r, c] = queue.shift();
                count++; // Count this land cell

                for (const [dr, dc] of directions) {
                    const newRow = r + dr;
                    const newCol = c + dc;

                    if (
                        newRow >= 0 && newRow < rows &&
                        newCol >= 0 && newCol < cols &&
                        grid[newRow][newCol] === 1 &&
                        !visited[newRow][newCol]
                    ) {
                        visited[newRow][newCol] = true;
                        queue.push([newRow, newCol]);
                    }
                }
            }
        };

        // Start BFS only from border cells
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (
                    (r === 0 || r === rows - 1 || c === 0 || c === cols - 1) && // Border check
                    grid[r][c] === 1 && // Land cell
                    !visited[r][c] // Not visited
                ) {
                    bfs(r, c);
                }
            }
        }

        return count;
    };

    // Example input
    const grid = [
        [1, 1, 0, 0],
        [1, 0, 0, 0],
        [0, 0, 1, 1],
        [0, 1, 1, 1],
    ];

    // console.log(countBorderConnectedLands(grid)); // Output: 4

    const minObstacles = (grid) => {
        const rows = grid.length;
        const cols = grid[0].length;

        const directions = [
            [1, 0],   // Down
            [-1, 0],  // Up
            [0, 1],   // Right
            [0, -1],  // Left
        ];

        // Create a queue for BFS: [row, col, obstacles]
        const queue = [[0, 0, 0]];
        const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
        visited[0][0] = true;

        while (queue.length > 0) {
            // debugger
            const [r, c, obstacles] = queue.shift();

            // Check if we've reached the bottom-right cell
            if (r === rows - 1 && c === cols - 1) {
                return obstacles;
            }

            for (const [dr, dc] of directions) {
                const newRow = r + dr;
                const newCol = c + dc;

                if (
                    newRow >= 0 &&
                    newRow < rows &&
                    newCol >= 0 &&
                    newCol < cols &&
                    !visited[newRow][newCol]
                ) {
                    visited[newRow][newCol] = true;
                    queue.push([newRow, newCol, obstacles + grid[newRow][newCol]]);
                }
            }
        }

        return -1; // Return -1 if no path exists
    };

    const gridObs = [
        [0, 1, 1],
        [1, 1, 0],
        [0, 0, 0],
    ];

    // console.log(minObstacles(gridObs)); // Output: 1
    const findPerimeter = (grid) => {
        const rows = grid.length;
        const cols = grid[0].length;

        // Directions for up, down, left, right (dr, dc)
        const directions = [
            [-1, 0], // Up
            [1, 0],  // Down
            [0, -1], // Left
            [0, 1]   // Right
        ];

        let perimeter = 0;

        // Traverse each cell in the grid
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (grid[r][c] === 1) {
                    // Start with a perimeter of 4 for each land cell
                    let cellPerimeter = 4;

                    // Check all 4 directions (up, down, left, right)
                    for (const [dr, dc] of directions) {
                        const newRow = r + dr;
                        const newCol = c + dc;

                        // If the neighbor is a land cell and within bounds, subtract 2 for the shared edge
                        if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols && grid[newRow][newCol] === 1) {
                            cellPerimeter -= 2; // Shared edge
                        }
                    }

                    // Add this cell's perimeter to the total
                    perimeter += cellPerimeter;
                }
            }
        }

        return perimeter;
    };

    // Test grid
    const gridP = [
        [0, 1, 0, 0],
        [1, 1, 1, 0],
        [0, 1, 0, 0],
        [1, 1, 0, 0]
    ];

    // Output the perimeter
    // console.log(findPerimeter(gridP));  // Expected output: 16

    const connectedOnes = (grid, startRow, startCol) => {
        const rows = grid.length;
        const cols = grid[0].length;

        const directions = [
            [-1, 0], // Up
            [1, 0],  // Down
            [0, -1], // Left
            [0, 1]   // Right
        ];

        const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
        let count = 0;

        // const bfs = (row, col) => {
        const queue = [[startRow, startCol]];
        visited[startRow][startCol] = true;

        while (queue.length > 0) {
            const [r, c] = queue.shift();
            count++;

            for (const [dr, dc] of directions) {
                const newRow = r + dr;
                const newCol = c + dc;

                if (
                    newRow >= 0 &&
                    newRow < rows &&
                    newCol >= 0 &&
                    newCol < cols &&
                    !visited[newRow][newCol] &&
                    grid[newRow][newCol] === 1
                ) {
                    visited[newRow][newCol] = true;
                    queue.push([newRow, newCol]);
                }
            }
        }
        // };

        // // Start BFS only if the starting cell is 1
        // if (grid[startRow][startCol] === 1) {
        //     bfs(startRow, startCol);
        // }

        return count;
    };

    const connectedOnesAutmomatic = (grid) => {
        const rows = grid.length;
        const cols = grid[0].length;

        const directions = [
            [-1, 0], // Up
            [1, 0],  // Down
            [0, -1], // Left
            [0, 1]   // Right
        ];

        const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
        let count = 0;

        const bfs = (startRow, startCol) => {
            const queue = [[startRow, startCol]];
            visited[startRow][startCol] = true;

            while (queue.length > 0) {
                const [r, c] = queue.shift();
                count++;

                for (const [dr, dc] of directions) {
                    const newRow = r + dr;
                    const newCol = c + dc;

                    if (
                        newRow >= 0 &&
                        newRow < rows &&
                        newCol >= 0 &&
                        newCol < cols &&
                        !visited[newRow][newCol] &&
                        grid[newRow][newCol] === 1
                    ) {
                        visited[newRow][newCol] = true;
                        queue.push([newRow, newCol]);
                    }
                }
            }
        };

        // Find the first 1 in the grid
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (grid[r][c] === 1 && !visited[r][c]) {
                    bfs(r, c); // Start BFS from the first unvisited 1
                    return count; // Return the count after the first cluster
                }
            }
        }

        return count; // If no 1s are found, count remains 0
    };

    const gridO = [
        [0, 1, 0, 0],
        [1, 1, 1, 0],
        [0, 1, 0, 1],
        [1, 0, 0, 1],
    ]

    // console.log(connectedOnes(gridO,0,1))

    const numIslands = (grid) => {
        const rows = grid.length;
        const cols = grid[0].length;
        const directions = [
            [-1, 0], // Up
            [1, 0],  // Down
            [0, -1], // Left
            [0, 1]   // Right
        ];
        const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
        let count = 0;

        const bfs = (startRow, startCol) => {
            const queue = [[startRow, startCol]];
            visited[startRow][startCol] = true;

            while (queue.length > 0) {
                // debugger
                const [r, c] = queue.shift();

                for (const [dr, dc] of directions) {
                    const newRow = r + dr;
                    const newCol = c + dc;

                    if (
                        newRow >= 0 &&
                        newRow < rows &&
                        newCol >= 0 &&
                        newCol < cols &&
                        !visited[newRow][newCol] &&
                        grid[newRow][newCol] === 1
                    ) {
                        visited[newRow][newCol] = true;
                        queue.push([newRow, newCol]);
                    }
                }
            }
        }

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (grid[r][c] === 1 && !visited[r][c]) {
                    // debugger
                    bfs(r, c); // Start BFS from the first unvisited 1
                    count++;
                }
            }
        }

        return count;

    }

    const gridIsl = [
        [1, 1, 0, 0, 0],
        [1, 1, 0, 0, 0],
        [0, 0, 1, 0, 0],
        [0, 0, 0, 1, 1],
    ];

    // console.log(numIslands(gridIsl))


    const shortestDistance = (grid) => {
        const rows = grid.length;
        const cols = grid[0].length;


        const directions = [
            [1, 0],   // Down
            [-1, 0],  // Up
            [0, 1],   // Right
            [0, -1],  // Left
        ];

        // Create a queue for BFS: [row, col, obstacles]
        const queue = [[0, 0, 0]];
        const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
        visited[0][0] = true;

        while (queue.length > 0) {
            // debugger
            const [r, c, obstacles] = queue.shift();

            // Check if we've reached the bottom-right cell
            if (r === rows - 1 && c === cols - 1) {
                return obstacles;
            }

            for (const [dr, dc] of directions) {
                const newRow = r + dr;
                const newCol = c + dc;

                if (
                    newRow >= 0 &&
                    newRow < rows &&
                    newCol >= 0 &&
                    newCol < cols &&
                    !visited[newRow][newCol] &&
                    grid[newRow][newCol] === 0
                ) {
                    visited[newRow][newCol] = true;
                    queue.push([newRow, newCol, obstacles + 1]);
                }
            }
        }

        return -1;

    }

    const gridSD = [
        [0, 1, 1],
        [0, 0, 0],
        [1, 0, 0],
    ]

    // console.log(shortestDistance(gridSD))

    const floodFillPr = (grid, sr, sc) => {
        const rows = grid.length;
        const cols = grid[0].length;

        const directions = [
            [1, 0],   // Down
            [-1, 0],  // Up
            [0, 1],   // Right
            [0, -1],  // Left
        ];

        const queue = [[sr, sc]]

        const visited = Array.from({ length: rows }, () => Array(cols).fill(false));

        while (queue.length > 0) {
            // debugger
            const [r, c] = queue.shift();

            for (const [dr, dc] of directions) {
                const newRow = r + dr;
                const newCol = c + dc;

                if (
                    newRow >= 0 &&
                    newRow < rows &&
                    newCol >= 0 &&
                    newCol < cols &&
                    !visited[newRow][newCol] &&
                    grid[newRow][newCol] === 1
                ) {
                    grid[newRow][newCol] = 2
                    visited[newRow][newCol] = true;
                    queue.push([newRow, newCol]);
                }
            }

        }

        return grid;

    }

    const gridFF = [
        [1, 1, 1],
        [1, 1, 0],
        [1, 0, 1],
    ]

    // console.log(floodFillPr(gridFF,1,1))

    const findNearestZeroAgain = (grid) => {
        const rows = grid.length;
        const cols = grid[0].length;

        const directions = [
            [1, 0],   // Down
            [-1, 0],  // Up
            [0, 1],   // Right
            [0, -1],  // Left
        ];

        const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
        const queue = [];

        // Initialize the queue with all positions of `0`s and mark them as visited
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (grid[r][c] === 0) {
                    queue.push([r, c]);
                    visited[r][c] = true;
                }
            }
        }

        // Perform BFS
        while (queue.length > 0) {
            const [r, c] = queue.shift();

            for (const [dr, dc] of directions) {
                const newRow = r + dr;
                const newCol = c + dc;

                if (
                    newRow >= 0 &&
                    newRow < rows &&
                    newCol >= 0 &&
                    newCol < cols &&
                    !visited[newRow][newCol] &&
                    grid[newRow][newCol] === 1
                ) {
                    grid[newRow][newCol] = grid[r][c] + 1;
                    visited[newRow][newCol] = true;
                    queue.push([newRow, newCol]);
                }
            }
        }

        return grid;
    };

    const gridNZ = [
        [0, 0, 0],
        [0, 1, 0],
        [1, 1, 1],
    ];

    // console.log(findNearestZeroAgain(gridNZ));

    const canVisitAllRooms = function (rooms) {
        let n = rooms.length;
        let visited = [];
        for (let i = 0; i < n; i++) {
            visited[i] = false;
        }

        function dfs(room) {
            debugger
            visited[room] = true;
            for (let i = 0; i < rooms[room].length; i++) {
                let key = rooms[room][i];
                if (!visited[key]) {
                    dfs(key);
                }
            }
        }

        dfs(0);

        for (let i = 0; i < n; i++) {
            if (!visited[i]) return false;
        }
        return true;
    };

    // console.log(canVisitAllRooms(
    //     [
    //         [1, 3],
    //         [3, 0, 1],
    //         [2],
    //         [0]
    //     ]
    // ))


    const numEnclaves = function (grid) {
        const rows = grid.length;
        const cols = grid[0].length;
        const directions = [
            [-1, 0],
            [1, 0],
            [0, -1],
            [0, 1]
        ];
        const visited = Array.from({ length: rows }, () => Array(cols).fill(false));

        const bfs = (startRow, startCol) => {
            const queue = [[startRow, startCol]];
            visited[startRow][startCol] = true;

            while (queue.length > 0) {
                const [r, c] = queue.shift();
                for (const [dr, dc] of directions) {
                    const newRow = r + dr;
                    const newCol = c + dc;
                    if (
                        newRow >= 0 &&
                        newRow < rows &&
                        newCol >= 0 &&
                        newCol < cols &&
                        !visited[newRow][newCol] &&
                        grid[newRow][newCol] === 1
                    ) {
                        visited[newRow][newCol] = true;
                        queue.push([newRow, newCol]);
                    }
                }
            }
        };

        for (let r = 0; r < rows; r++) {
            for (let c of [0, cols - 1]) {
                if (grid[r][c] === 1 && !visited[r][c]) bfs(r, c);
            }
        }
        for (let c = 0; c < cols; c++) {
            for (let r of [0, rows - 1]) {
                if (grid[r][c] === 1 && !visited[r][c]) bfs(r, c);
            }
        }

        let count = 0;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (grid[r][c] === 1 && !visited[r][c]) {
                    count++;
                }
            }
        }

        return count;
    };


    // console.log(numEnclaves([[0, 1, 1, 0], [0, 0, 1, 0], [0, 0, 1, 0], [0, 0, 0, 0]]));

    const isBipartite = function (graph) {
        const n = graph.length;
        const color = new Array(n).fill(-1);

        for (let start = 0; start < n; start++) {
            if (color[start] !== -1) continue;

            const queue = [start];
            color[start] = 0;

            while (queue.length) {
                debugger
                const u = queue.shift();
                for (const v of graph[u]) {
                    if (color[v] === -1) {
                        color[v] = 1 - color[u]; // opposite color
                        queue.push(v);
                    } else if (color[v] === color[u]) {
                        // Same color on both ends of an edge => not bipartite
                        return false;
                    }
                }
            }
        }
        return true;
    };

    // console.log(isBipartite([[1, 2, 3], [0, 2], [0, 1, 3], [0, 2]]));

    const updateMatrix = (mat) => {

        let rows = mat.length;
        let cols = mat[0].length;

        let visited = Array.from({ length: rows }, () => Array(cols).fill(Infinity));

        let queue = [];

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (mat[r][c] === 0) {
                    visited[r][c] = 0;
                    queue.push([r, c]);
                }
            }
        }


        let directions = [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1]
        ];

        while (queue.length) {

            let [r, c] = queue.shift();

            for (let [dr, dc] of directions) {
                debugger

                let newRow = r + dr;
                let newCol = c + dc;

                if (
                    newRow >= 0 && newRow < rows &&
                    newCol >= 0 && newCol < cols &&
                    visited[newRow][newCol] > visited[r][c] + 1
                ) {
                    visited[newRow][newCol] = visited[r][c] + 1;
                    queue.push([newRow, newCol]);
                }
            }
        } p

        return visited;

    }

    // console.log(updateMatrix([[0, 0, 0], [0, 1, 0], [0, 0, 0]]));

    const minJumps = function (arr) {
        const n = arr.length;
        if (n === 1) return 0;

        const map = {};
        for (let i = 0; i < n; i++) {
            if (!map[arr[i]]) map[arr[i]] = [];
            map[arr[i]].push(i);
        }

        const queue = [0];
        const visited = Array(n).fill(false);
        visited[0] = true;
        let steps = 0;

        while (queue.length) {
            let size = queue.length;

            while (size--) {
                debugger
                let i = queue.shift();

                if (i === n - 1) return steps;

                if (i - 1 >= 0 && !visited[i - 1]) {
                    visited[i - 1] = true;
                    queue.push(i - 1);
                }

                if (i + 1 < n && !visited[i + 1]) {
                    visited[i + 1] = true;
                    queue.push(i + 1);
                }

                if (map[arr[i]]) {
                    for (let nei of map[arr[i]]) {
                        if (!visited[nei]) {
                            visited[nei] = true;
                            queue.push(nei);
                        }
                    }
                    delete map[arr[i]];
                }
            }

            steps++;
        }

        return -1;
    };

    // console.log(minJumps([100, -23, -23, 404, 100, 23, 23, 23, 3, 404]));

    // console.log(findNearestZeroAgain(gridNZ));


    const findCircleNum = (isConnected) => {
        const n = isConnected.length;
        const visited = []

        const dfs = (city) => {
            debugger
            for (let neighbor = 0; neighbor < n; neighbor++) {
                if (isConnected[city][neighbor] === 1 && !visited[neighbor]) {
                    visited[neighbor] = true;
                    dfs(neighbor);
                }
            }
        };

        let provinceCount = 0;

        for (let i = 0; i < n; i++) {
            if (!visited[i]) {
                dfs(i);
                provinceCount++;
            }
        }

        return provinceCount;
    };

    // console.log(findCircleNum([[1,1,0],[1,1,0],[0,0,1]]));

    var islandPerimeter = function (grid) {
        let rows = grid.length;
        let cols = grid[0].length;
        let visited = Array.from({ length: rows }, () => Array(cols).fill(false));
        let perimeter = 0;


        const dfs = (r, c) => {
            if (r < 0 || c < 0 || r >= rows || c >= cols) {
                perimeter++;
                return;
            }

            if (grid[r][c] === 0) {
                perimeter++;
                return;
            }

            if (visited[r][c]) return;

            visited[r][c] = true;

            dfs(r - 1, c);
            dfs(r + 1, c);
            dfs(r, c - 1);
            dfs(r, c + 1);

        }
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (grid[r][c] === 1) {
                    dfs(r, c);
                    return perimeter;
                }
            }
        }

        return perimeter
    };

    const maxIslands = (grid) => {
        const rows = grid.length;
        const cols = grid[0].length;
        const directions = [
            [-1, 0],
            [1, 0],
            [0, -1],
            [0, 1]
        ];

        const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
        let maxCount = 0

        const bfs = (startRow, startCol) => {
            const queue = [[startRow, startCol]];
            visited[startRow][startCol] = true;
            let count = 1

            while (queue.length > 0) {
                const [r, c] = queue.shift();
                for (const [dr, dc] of directions) {
                    const newRow = r + dr;
                    const newCol = c + dc;

                    if (
                        newRow >= 0 &&
                        newRow < rows &&
                        newCol >= 0 &&
                        newCol < cols &&
                        !visited[newRow][newCol] &&
                        grid[newRow][newCol] === 1
                    ) {
                        count++
                        visited[newRow][newCol] = true;
                        queue.push([newRow, newCol]);
                    }
                }
            }
            maxCount = Math.max(maxCount, count)

        }
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (grid[r][c] === 1 && !visited[r][c]) {
                    bfs(r, c)
                }
            }
        }
        return maxCount;
    }

    // console.log(maxIslands([
    //     [0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
    //     [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0],
    //     [0, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
    //     [0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0],
    //     [0, 1, 0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 0],
    //     [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
    //     [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0],
    //     [0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0]
    // ]))

    const canFinish = function (numCourses, prerequisites) {
        const adj = Array.from({ length: numCourses }, () => []);
        const indegree = Array(numCourses).fill(0);

        for (const [course, prereq] of prerequisites) {
            adj[prereq].push(course);
            indegree[course]++;
        }

        console.log(adj)
        console.log(indegree);

        const queue = [];
        for (let i = 0; i < numCourses; i++) {
            if (indegree[i] === 0) queue.push(i);
        }

        let taken = 0;

        while (queue.length > 0) {
            debugger
            const curr = queue.shift();
            taken++;

            for (const neighbor of adj[curr]) {
                indegree[neighbor]--;
                if (indegree[neighbor] === 0) {
                    queue.push(neighbor);
                }
            }
        }

        return taken === numCourses;
    };

    // console.log(canFinish(2,[[1,0]]))


    const shortestPathBinaryMatrix = function (grid) {

        let rows = grid.length;
        let cols = grid[0].length;

        const directions = [
            [-1, 0],  // up
            [1, 0],   // down
            [0, -1],  // left
            [0, 1],   // right
            [-1, -1], // up-left
            [-1, 1],  // up-right
            [1, -1],  // down-left
            [1, 1]    // down-right
        ];

        const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
        const queue = [[0, 0, 0]];

        visited[0][0] = true;

        if (grid[0][0] !== 0) {
            return -1
        }


        while (queue.length > 0) {
            const [r, c, steps] = queue.shift();
            if (r === grid.length - 1 && c === grid[0].length - 1) {
                return steps + 1;
            }
            for (const [dr, dc] of directions) {
                const newRow = r + dr;
                const newCol = c + dc;

                if (
                    newRow >= 0 &&
                    newRow < rows &&
                    newCol >= 0 &&
                    newCol < cols &&
                    grid[newRow][newCol] === 0 &&
                    !visited[newRow][newCol]
                ) {
                    visited[newRow][newCol] = true;
                    queue.push([newRow, newCol, steps + 1]);
                }
            }
        }
        return -1;

    };

    // console.log(shortestPathBinaryMatrix([[0, 0, 0], [1, 1, 0], [1, 1, 0]]))

    const numBusesToDestination = function (routes, source, target) {
        if (source === target) return 0;

        let stopToBuses = {};
        for (let i = 0; i < routes.length; i++) {
            for (let stop of routes[i]) {
                if (!stopToBuses[stop]) stopToBuses[stop] = [];
                stopToBuses[stop].push(i);
            }
        }

        console.log(stopToBuses)

        let visitedBuses = new Set();
        let visitedStops = new Set();
        let queue = [[source, 0]];

        visitedStops.add(source);

        while (queue.length > 0) {
            let [stop, busesTaken] = queue.shift();
            debugger
            if (stop === target) return busesTaken;

            for (let bus of stopToBuses[stop] || []) {
                if (visitedBuses.has(bus)) continue;
                visitedBuses.add(bus);

                for (let nextStop of routes[bus]) {
                    if (!visitedStops.has(nextStop)) {
                        visitedStops.add(nextStop);
                        queue.push([nextStop, busesTaken + 1]);
                    }
                }
            }
        }

        return -1;
    };

    // console.log(numBusesToDestination([[1, 2, 7], [3, 6, 7]],1,6))

    // const minJumps = function (arr) {
    //     const n = arr.length;
    //     if (n === 1) return 0;

    //     const map = {};
    //     for (let i = 0; i < n; i++) {
    //         if (!map[arr[i]]) map[arr[i]] = [];
    //         map[arr[i]].push(i);
    //     }

    //     console.log(map)

    //     const queue = [0];
    //     const visited = Array(n).fill(false);
    //     visited[0] = true;
    //     let steps = 0;

    //     while (queue.length) {
    //         let size = queue.length;

    //         while (size--) {
    //             let i = queue.shift();

    //             if (i === n - 1) return steps;

    //             if (i - 1 >= 0 && !visited[i - 1]) {
    //                 visited[i - 1] = true;
    //                 queue.push(i - 1);
    //             }

    //             if (i + 1 < n && !visited[i + 1]) {
    //                 visited[i + 1] = true;
    //                 queue.push(i + 1);
    //             }

    //             if (map[arr[i]]) {
    //                 for (let nei of map[arr[i]]) {
    //                     if (!visited[nei]) {
    //                         visited[nei] = true;
    //                         queue.push(nei);
    //                     }
    //                 }
    //                 delete map[arr[i]];
    //             }
    //         }

    //         steps++;
    //     }

    //     return -1;
    // };

    // console.log(minJumps([100, -23, -23, 404, 100, 23, 23, 23, 3, 404]))

    const minReorder = function (n, connections) {
        const graph = Array.from({ length: n }, () => []);

        for (let [a, b] of connections) {
            graph[a].push([b, 1]); // 1 means original direction: a -> b
            graph[b].push([a, 0]); // 0 means reverse direction (already correct to go to a)
        }

        let visited = new Array(n).fill(false);
        let result = 0;

        function dfs(node) {
            debugger
            visited[node] = true;
            for (let [nei, direction] of graph[node]) {
                if (!visited[nei]) {
                    result += direction;
                    dfs(nei);
                }
            }
        }

        dfs(0);
        return result;
    }

    // console.log(minReorder(6, [[0, 1], [1, 3], [2, 3], [4, 0], [4, 5]]))

    var shortestPath = function (grid, k) {

        //0 is empty and
        //1 is obstacle
        //move up, left, down, right from 0 (empty cell) in one step
        //eliminate k obstacles 1
        //need to return minimum number of steps to go from 0,0 to m-1, n-1

        const rows = grid.length;
        const cols = grid[0].length;

        if (k >= rows + cols - 2) return rows + cols - 2;


        const visited = Array.from({ length: rows }, () =>
            Array.from({ length: cols }, () =>
                Array(k + 1).fill(false)
            )
        );

        const directions = [
            [-1, 0],
            [1, 0],
            [0, -1],
            [0, 1]
        ];

        const queue = [[0, 0, k, 0]];
        visited[0][0][k] = true;

        while (queue.length > 0) {
            const [r, c, remainingK, steps] = queue.shift();

            if (r === rows - 1 && c === cols - 1) return steps;

            for (const [dr, dc] of directions) {

                const newRow = r + dr;
                const newCol = c + dc;

                if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols) {
                    const cell = grid[newRow][newCol];
                    let newK = remainingK;

                    if (cell === 1) {
                        if (remainingK > 0) {
                            newK = remainingK - 1;
                        } else {
                            continue;
                        }
                    }

                    if (!visited[newRow][newCol][newK]) {
                        visited[newRow][newCol][newK] = true;
                        queue.push([newRow, newCol, newK, steps + 1]);
                    }
                }
            }
        }

        return -1;

    };

    /**
 * @param {number[][]} grid
 * @return {number}
 */
    var minCost = function (grid) {
        const m = grid.length, n = grid[0].length;

        // Directions: [rowOffset, colOffset]
        const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]]; // right, left, down, up

        // Deque for 0-1 BFS
        const deque = [];
        deque.push([0, 0, 0]); // [row, col, cost]

        const dist = Array.from({ length: m }, () => Array(n).fill(Infinity));
        dist[0][0] = 0;

        while (deque.length > 0) {
            const [r, c, cost] = deque.shift();

            // If already found a better path, skip
            if (cost > dist[r][c]) continue;

            // If we reached bottom-right
            if (r === m - 1 && c === n - 1) return cost;

            for (let d = 0; d < 4; d++) {
                const nr = r + dirs[d][0];
                const nc = c + dirs[d][1];

                if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;

                // If current direction matches arrow → 0 cost, else 1
                const addCost = (d + 1 === grid[r][c]) ? 0 : 1;
                const newCost = cost + addCost;

                if (newCost < dist[nr][nc]) {
                    dist[nr][nc] = newCost;

                    if (addCost === 0) {
                        deque.unshift([nr, nc, newCost]); // push front
                    } else {
                        deque.push([nr, nc, newCost]); // push back
                    }
                }
            }
        }

        return -1; // should never happen
    };

    var eventualSafeNodes = function (graph) {
        //terminal node => if there is no outgoing edges.
        //safe node => if every path leads to a terminal node.
        //return => array containing safe nodes of the graph.

        const n = graph.length;
        const outdegree = new Array(n).fill(0);

        // Count outdegree
        for (let i = 0; i < n; i++) {
            outdegree[i] = graph[i].length;
        }

        const queue = [];
        const safe = new Array(n).fill(false);

        // Start from terminal nodes
        for (let i = 0; i < n; i++) {
            if (outdegree[i] === 0) queue.push(i);
        }

        while (queue.length > 0) {
            debugger
            const node = queue.shift();
            safe[node] = true;

            // Instead of reverse graph, scan all nodes
            for (let i = 0; i < n; i++) {
                if (graph[i].includes(node)) {
                    outdegree[i]--;
                    if (outdegree[i] === 0) {
                        queue.push(i);
                    }
                }
            }
        }

        // Collect safe nodes
        const result = [];
        for (let i = 0; i < n; i++) {
            if (safe[i]) result.push(i);
        }

        return result;
    };

    // console.log(eventualSafeNodes([[1,2],[2,3],[5],[0],[5],[],[]]))

    // return (
    //     <div>GraphPr</div>
    // )

export default GraphPr; 