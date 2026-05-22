import React from 'react'

const BipatiteGraph = () => {

    function isBipartite(graph) {
        const n = graph.length;
        const color = Array(n).fill(-1); // -1 indicates uncolored
        
        debugger
        for (let start = 0; start < n; start++) {
          if (color[start] === -1) {
            // Start BFS for this component
            const queue = [start];
            
            color[start] = 0; // Start coloring with 0
            
            while (queue.length > 0) {
              const node = queue.shift();
            //   console.log(node);
              
              for (const neighbor of graph[node]) {
    
                if (color[neighbor] === -1) {
                  // Color with the opposite color
                  color[neighbor] = 1 - color[node];
                  queue.push(neighbor);
                } else if (color[neighbor] === color[node]) {
                  // Found a conflict
                  return false;
                }
              }
            }
          }
        }
        
        return true; // No conflicts, graph is bipartite
      }
      
      // Example Usage
    //   const graph = [
    //     [1, 3],
    //     [0, 2],
    //     [1, 3],
    //     [0, 2]
    //   ];
      
    //   console.log(isBipartite(graph)); // Output: true


    function eventualSafeNodes(graph) {
        const n = graph.length;
        const color = Array(n).fill(0); // 0: unvisited, 1: visiting, 2: safe
      
        const dfs = (node) => {
            debugger
          if (color[node] > 0) return color[node] === 2; // If already visited, return true if safe
          color[node] = 1; // Mark as visiting
          
          for (const neighbor of graph[node]) {
            if (color[neighbor] === 1 || !dfs(neighbor)) {
              return false; // Cycle detected or neighbor is unsafe
            }
          }
          
          color[node] = 2; // Mark as safe
          return true;
        };
      
        const safeNodes = [];
        for (let i = 0; i < n; i++) {
          if (dfs(i)) safeNodes.push(i); // Add safe nodes to the result
        }
      
        return safeNodes;
      }
      
      // Example Usage
      const graph = [
        [1, 2],
        [2, 3],
        [5],
        [0],
        [5],
        [],
        []
      ];
      
      console.log(eventualSafeNodes(graph)); // Output: [2, 4, 5, 6]
      
      

  return (
    <div>BipatiteGraph</div>
  )
}

export default BipatiteGraph;
