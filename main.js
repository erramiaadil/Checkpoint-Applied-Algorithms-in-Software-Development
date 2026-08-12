/**
 * Dijkstra's Algorithm Implementation
 *
 * @param {Object} graph - The weighted graph adjacency list.
 * @param {string} start - The starting vertex.
 * @returns {Object} - An object containing the shortest distances to all vertices.
 */
function dijkstra(graph, start) {
  // 1. Initialize distances and visited set
  const distances = {};
  const visited = new Set();
  const nodes = Object.keys(graph);

  // Set all initial distances to Infinity, except the start node which is 0
  for (let node of nodes) {
    distances[node] = Infinity;
  }
  distances[start] = 0;

  while (visited.size < nodes.length) {
    // 2. Find the unvisited node with the smallest known distance
    let currentNode = null;
    let minDistance = Infinity;

    for (let node of nodes) {
      if (!visited.has(node) && distances[node] < minDistance) {
        minDistance = distances[node];
        currentNode = node;
      }
    }

    // If no reachable nodes are left, break the loop
    if (currentNode === null) break;

    // 3. Check neighbors of the current node
    const neighbors = graph[currentNode];
    for (let neighbor in neighbors) {
      let weight = neighbors[neighbor];
      let distanceThroughCurrent = distances[currentNode] + weight;

      // If the new path is shorter, update the distance
      if (distanceThroughCurrent < distances[neighbor]) {
        distances[neighbor] = distanceThroughCurrent;
      }
    }

    // 4. Mark the current node as visited
    visited.add(currentNode);
  }

  return distances;
}

/**
 * TEST THE SOLUTION
 */

const graph = {
  A: { B: 4, C: 2 },
  B: { A: 4, C: 5, D: 10 },
  C: { A: 2, B: 5, D: 3 },
  D: { B: 10, C: 3 },
};

const shortestDistances = dijkstra(graph, "A");

console.log("Shortest distances from vertex 'A':");
console.log(shortestDistances);

/* 
Expected Output:
{
  "A": 0,
  "B": 4,
  "C": 2,
  "D": 5
}
*/
