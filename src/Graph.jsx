import React from 'react'

const Graph = () => {

  // int n,m;
  // cin >> n >> m;
  // int adj[+1][m+1]
  // for(int i=0;i<m;i++){
  //     int u,v;
  //     cin >> u >> v;
  //     adj[u].push_back(v);
  //     adj[v].push_back(u);
  // }

  // const n = parseInt(prompt("Enter number of nodes: "));
  // const m = parseInt(prompt("Enter number of edges: "));

  // const adj = Array.from({ length: n + 1 }, () => Array(n + 1).fill(0));

  // for (let i = 0; i < m; i++) {
  //     const u = parseInt(prompt("Enter u: "));
  //     const v = parseInt(prompt("Enter v: "));
  //     adj[u][v] = 1;
  //     adj[v][u] = 1;
  // }

  // const n = parseInt(prompt("Enter number of nodes: "));
  // const m = parseInt(prompt("Enter number of edges: "));

  // Initialize adjacency list
  // const adj = Array.from({ length: n + 1 }, () => []);

  // // Input edges and populate adjacency list
  // for (let i = 0; i < m; i++) {
  //     const u = parseInt(prompt("Enter u: "));
  //     const v = parseInt(prompt("Enter v: "));
  //     adj[u].push(v);
  //     adj[v].push(u); // For undirected graph
  // }

  // console.log(adj);

  function bfs(graph, start) {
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

    return result; // Return the traversal order
  }

  // Graph represented as an adjacency list (1-based indexing)
  // const graph = [
  //   [],          // Node 0 (ignored for 1-based indexing)
  //   [2, 3],      // Node 1 -> 2, 3
  //   [1, 4],      // Node 2 -> 1, 4
  //   [1, 4],      // Node 3 -> 1, 4
  //   [2, 3]       // Node 4 -> 2, 3
  // ];

  // Perform BFS starting from node 1
  // const traversal = bfs(graph, 1);
  // console.log("BFS Traversal Order:", traversal);

  // --------------*---------------*-----------*---------*-----------*-----------*--------------*---------------*----*

  // Adjacency List representation of a graph

  const graph = {
    1: [2, 3],
    2: [1, 5, 6],
    3: [1, 4, 7],
    4: [3, 8],
    5: [2],
    6: [2],
    7: [3, 8],
    8: [4, 7]
  };

  // Recursive DFS function
  function dfs(graph, start, visited = new Set(), result = []) {
    visited.add(start);
    result.push(start);

    for (const neighbor of graph[start]) {
      console.log(neighbor, 'ne');
      if (!visited.has(neighbor)) {
        dfs(graph, neighbor, visited, result);
      }
    }

    return result;
  }


  // Example usage
  // console.log(dfs(graph, 1));

  // --------------*---------------*-----------*---------*-----------*-----------*--------------*---------------*----*

  function findProvinces(n, connections) {
    // Step 1: Build adjacency list
    const graph = {};
    for (let i = 1; i <= n; i++) graph[i] = [];
    for (const [u, v] of connections) {
      graph[u].push(v);
      graph[v].push(u); // Undirected graph
    }

    console.log(graph);

    // Step 2: Set to track visited nodes
    const visited = new Set();

    // Step 3: DFS function

    function dfs(node) {
      visited.add(node);
      for (const neighbor of graph[node]) {
        if (!visited.has(neighbor))
          return dfs(neighbor);
      }
    }

    // Step 4: Count provinces
    let provinceCount = 0;
    for (let i = 1; i <= n; i++) {

      if (!visited.has(i)) {
        dfs(i); // Start DFS for unvisited node

        provinceCount++; // New province found
        console.log(visited, i);
        console.log(provinceCount, 'p');
      }
    }

    return provinceCount;
  }

  // Example usage
  const n = 8; // Total nodes (1 to 8)
  const connections = [
    [1, 2],
    [2, 3],
    [4, 5],
    [5, 6],
    [7, 8]
  ];

  // console.log(findProvinces(n, connections)); // Output: 3

  // --------------*---------------*-----------*---------*-----------*-----------*--------------*---------------*----*

  function numIslands(matrix) {
    if (!matrix || matrix.length === 0) return 0;

    const rows = matrix.length;
    const cols = matrix[0].length;
    let islandCount = 0;

    // Helper function for DFS

    function dfs(row, col) {

      // Boundary and base case check
      if (row < 0 || row >= rows || col < 0 || col >= cols || matrix[row][col] === 0) {
        return;
      }

      // Mark the cell as visited (set to 0)
      matrix[row][col] = 0;

      // Explore all 4 possible directions
      dfs(row - 1, col); // Up
      dfs(row + 1, col); // Down
      dfs(row, col - 1); // Left
      dfs(row, col + 1); // Right
    }

    // Traverse the matrix
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        if (matrix[i][j] === 1) {
          dfs(i, j); // Explore the entire island
          islandCount++; // Found a new island
        }
      }
    }

    return islandCount;
  }

  // Example usage
  const grid = [
    [1, 1, 0, 0, 0],
    [1, 1, 0, 1, 1],
    [0, 0, 1, 0, 0],
    [0, 0, 0, 1, 1]
  ];

  // console.log(numIslands(grid)); // Output: 3

  // --------------*---------------*-----------*---------*-----------*-----------*--------------*---------------*----*

  function floodFill(image, sr, sc, newColor) {
    const rows = image.length;
    const cols = image[0].length;
    const originalColor = image[sr][sc];

    // If the original color is the same as the new color, no need to fill
    if (originalColor === newColor) return image;

    // Helper function for DFS
    function dfs(row, col) {
      // Boundary and base condition checks
      if (row < 0 || row >= rows || col < 0 || col >= cols || image[row][col] !== originalColor) {
        return;
      }

      // Fill the current cell with the new color
      image[row][col] = newColor;

      // Recursively fill the neighboring cells
      dfs(row - 1, col); // Up
      dfs(row + 1, col); // Down
      dfs(row, col - 1); // Left
      dfs(row, col + 1); // Right
    }

    // Start DFS from the given starting cell
    dfs(sr, sc);

    return image;
  }

  // Example usage
  const image = [
    [1, 1, 1],
    [1, 1, 0],
    [1, 0, 1]
  ];
  const sr = 1, sc = 1, newColor = 2;

  // console.log(floodFill(image, sr, sc, newColor));

  // --------------*---------------*-----------*---------*-----------*-----------*--------------*---------------*----*
  // ROTTEN ORANGES

  function orangesRotting(grid) {
    const rows = grid.length;
    const cols = grid[0].length;

    const directions = [
      [0, 1],  // Right
      [0, -1], // Left
      [1, 0],  // Down
      [-1, 0]  // Up
    ];

    let queue = [];
    let freshCount = 0;
    let time = 0;

    // Step 1: Initialize the queue with rotten oranges and count fresh oranges
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (grid[r][c] === 2) {
          queue.push([r, c]); // Add rotten orange to queue
        } else if (grid[r][c] === 1) {
          freshCount++; // Count fresh oranges
        }
      }
    }

    // Step 2: BFS to rot oranges
    while (queue.length > 0 && freshCount > 0) {
      const size = queue.length;

      for (let i = 0; i < size; i++) {
        const [row, col] = queue.shift();

        console.log(row, col);

        for (const [dr, dc] of directions) {

          const newRow = row + dr;
          const newCol = col + dc;

          if (
            newRow >= 0 && newRow < rows &&
            newCol >= 0 && newCol < cols &&
            grid[newRow][newCol] === 1
          ) {
            grid[newRow][newCol] = 2; // Rot the fresh orange
            queue.push([newRow, newCol]); // Add it to the queue
            freshCount--; // Decrease the fresh count
          }
        }
      }

      time++; // Increment time after processing each BFS level
    }


    // Step 3: Return result
    return freshCount === 0 ? time : -1;
  }

  // Example usage
  const gridn = [
    [0, 1, 2],
    [0, 1, 1],
    [2, 1, 1]
    // [2, 1, 1],
    // [1, 1, 0],
    // [0, 1, 1]
  ];

  console.log(orangesRotting(gridn)); // Output: 4

  // --------------*---------------*-----------*---------*-----------*-----------*--------------*---------------*----*
  // CYCLE DETECTION

  function hasCycleUndirected(graph) {
    const visited = new Set();

    function dfs(node, parent) {
      visited.add(node);

      for (const neighbor of graph[node]) {
        if (!visited.has(neighbor)) {
          if (dfs(neighbor, node)) {
            return true; // Found a cycle
          }
        } else if (neighbor !== parent) {
          return true; // Cycle detected
        }
      }

      return false;
    }

    // Check all components of the graph
    for (const node in graph) {
      if (!visited.has(node)) {
        if (dfs(node, -1)) {
          return true; // Cycle exists
        }
      }
    }

    return false; // No cycle found
  }

  // Example usage
  const graphUndirected = {
    1: [2, 3],
    2: [1, 4],
    3: [1],
    4: [2, 5],
    5: [4]
  };
  // console.log(hasCycleUndirected(graphUndirected)); // Output: false (no cycle)

  // --------------*---------------*-----------*---------*-----------*-----------*--------------*---------------*----*

  function hasCycleDirected(graph) {
    const state = {}; // 0 = not visited, 1 = visiting, 2 = fully visited

    function dfs(node) {

      if (state[node] === 1) {
        return true; // Cycle detected
      }
      if (state[node] === 2) {
        return false; // Already processed
      }

      state[node] = 1; // Mark as visiting

      for (const neighbor of graph[node]) {
        if (dfs(neighbor)) {
          return true; // Cycle exists
        }
      }

      state[node] = 2; // Mark as fully visited
      return false;
    }

    // Check all components of the graph
    for (const node in graph) {
      if (!state[node]) {
        if (dfs(node)) {
          return true; // Cycle exists
        }
      }
    }

    return false; // No cycle found
  }

  // Example usage
  const graphDirected = {
    1: [2],
    2: [3],
    3: [4],
    4: [2] // Cycle: 2 -> 3 -> 4 -> 2
  };
  // console.log(hasCycleDirected(graphDirected)); // Output: true (cycle exists)

  // --------------*---------------*-----------*---------*-----------*-----------*--------------*---------------*----*
  // NEAREST DISTANCE OF A SINGLE CELL

  function nearestCellDistance(matrix) {
    const rows = matrix.length;
    const cols = matrix[0].length;

    const directions = [
      [0, 1],  // Right
      [0, -1], // Left
      [1, 0],  // Down
      [-1, 0]  // Up
    ];

    const distance = Array.from({ length: rows }, () => Array(cols).fill(Infinity));

    const queue = [];

    // Step 1: Initialize the queue with all cells containing '1'

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (matrix[r][c] === 1) {
          distance[r][c] = 0; // Distance to itself is 0
          queue.push([r, c]); // Add to BFS queue
        }
      }
    }

    // Step 2: BFS to calculate minimum distances

    while (queue.length > 0) {
      const [row, col] = queue.shift();

      for (const [dr, dc] of directions) {
        const newRow = row + dr;
        const newCol = col + dc;

        if (
          newRow >= 0 && newRow < rows &&
          newCol >= 0 && newCol < cols &&
          distance[newRow][newCol] > distance[row][col] + 1
        ) {
          distance[newRow][newCol] = distance[row][col] + 1;
          queue.push([newRow, newCol]); // Add the neighbor to the queue
        }
      }
    }

    return distance;
  }

  // Example usage
  const matrix = [
    [0, 0, 1],
    [0, 1, 0],
    [1, 0, 0]
  ];

  // console.log(nearestCellDistance(matrix));


  // --------------*---------------*-----------*---------*-----------*-----------*--------------*---------------*----*
  // REPLACE 'O's WITH 'X' WITH SURROUNDED REGION

  function replaceOwithX(matrix) {
    const rows = matrix.length;
    const cols = matrix[0].length;
    debugger
    // Helper function for DFS
    function dfs(row, col) {
      // Boundary and base condition checks
      if (row < 0 || row >= rows || col < 0 || col >= cols || matrix[row][col] !== 'O') {
        return;
      }

      // Mark the cell as visited (use a temporary marker, e.g., '#')
      matrix[row][col] = '#';

      // Recursively mark the neighboring cells
      dfs(row - 1, col); // Up
      dfs(row + 1, col); // Down
      dfs(row, col - 1); // Left
      dfs(row, col + 1); // Right
    }

    // Step 1: Mark boundary-connected 'O's with '#'
    for (let r = 0; r < rows; r++) {
      if (matrix[r][0] === 'O') dfs(r, 0); // Left boundary
      if (matrix[r][cols - 1] === 'O') dfs(r, cols - 1); // Right boundary
    }
    for (let c = 0; c < cols; c++) {
      if (matrix[0][c] === 'O') dfs(0, c); // Top boundary
      if (matrix[rows - 1][c] === 'O') dfs(rows - 1, c); // Bottom boundary
    }

    // Step 2: Replace all remaining 'O's with 'X' and revert '#' back to 'O'
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (matrix[r][c] === 'O') {
          matrix[r][c] = 'X'; // Replace surrounded 'O's with 'X'  
        } else if (matrix[r][c] === '#') {
          matrix[r][c] = 'O'; // Revert boundary-connected cells
        }
      }
    }

    return matrix;
  }

  // Example Usage
  const replaceMatrix = [
    ['X', 'X', 'X', 'X', 'X'],
    ['X', 'O', 'O', 'X', 'O'],
    ['X', 'X', 'O', 'X', 'O'],
    ['X', 'O', 'X', 'O', 'X'],
    ['O', 'O', 'X', 'X', 'X'],
  ];

  // console.log(replaceOwithX(replaceMatrix));

  // --------------*---------------*-----------*---------*-----------*-----------*--------------*---------------*----*
  // FIND ENCLAVES

  const findEnclaves = (matrix) => {
    const rows = matrix.length;
    const cols = matrix[0].length;
    let enclaves = 0;

    // Helper function for DFS
    function dfs(row, col) {
      // Boundary and base condition checks
      if (row < 0 || row >= rows || col < 0 || col >= cols || matrix[row][col] !== 1) {
        return;
      }

      // Mark the cell as visited (use a temporary marker, e.g., '#')
      matrix[row][col] = '#';

      // Recursively mark the neighboring cells
      dfs(row - 1, col); // Up
      dfs(row + 1, col); // Down
      dfs(row, col - 1); // Left
      dfs(row, col + 1); // Right
    }      

    for (let r = 0; r < rows; r++) {
      if (matrix[r][0] === 1) dfs(r, 0); // Left boundary
      if (matrix[r][cols - 1] === 1) dfs(r, cols - 1); // Right boundary
    }
    for (let c = 0; c < cols; c++) {
      if (matrix[0][c] === 1) dfs(0, c); // Top boundary
      if (matrix[rows - 1][c] === 1) dfs(rows - 1, c); // Bottom boundary
    }

    // Step 2: Replace all remaining 'O's with 'X' and revert '#' back to 'O'

    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        if (matrix[i][j] === 1) {
          enclaves++; // Found a new island
        }
      }
    }
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (matrix[r][c] === '#') {
          matrix[r][c] = 1; // Revert boundary-connected cells
        }
      }
    }
    return enclaves
  }

  const matrixEnclaves = [
    [0, 0, 0, 1, 1],
    [0, 0, 1, 1, 0],
    [0, 1, 0, 0, 0],
    [0, 1, 1, 0, 0],
    [0, 0, 0, 1, 1],
  ]

  // console.log(findEnclaves(matrixEnclaves))

  // --------------*---------------*-----------*---------*-----------*-----------*--------------*---------------*----*
  // DISTINCT ISLANDS 

  function numDistinctIslands(grid) {
    const rows = grid.length;
    const cols = grid[0].length;
    const visited = new Set();
    const shapes = new Set();
    debugger
    // Helper function for DFS
    function dfs(row, col, originRow, originCol, shape) {
      debugger

      // Boundary and base condition checks
      if (row < 0 || row >= rows || col < 0 || col >= cols || grid[row][col] === 0 || visited.has(`${row},${col}`)) {
        return;
      }

      // Mark cell as visited
      visited.add(`${row},${col}`);

      // Compute relative position of the cell
      shape.push([row - originRow, col - originCol]);

      // Explore neighbors
      dfs(row - 1, col, originRow, originCol, shape); // Up
      dfs(row + 1, col, originRow, originCol, shape); // Down
      dfs(row, col - 1, originRow, originCol, shape); // Left
      dfs(row, col + 1, originRow, originCol, shape); // Right
    }

    // Main traversal
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (grid[r][c] === 1 && !visited.has(`${r},${c}`)) {
          const shape = [];
          dfs(r, c, r, c, shape);
          // Normalize the shape by converting to a string
          shapes.add(JSON.stringify(shape));
        }
      }
    }

    // Return the number of distinct shapes
    return shapes.size;
  }

  // Example usage
  const gridIsl = [
    [1, 1, 0, 1, 1],
    [1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1],
    [1, 1, 0, 1, 1]
  ];

  // console.log(numDistinctIslands(gridIsl));


  return (
    <div>Graph</div>
  )
}

export default Graph;
