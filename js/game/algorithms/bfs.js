function bfs(grid, start, end) {
    const queue = [start];
    const visited = new Set();
    const parent = {};
    
    visited.add(start.toString());

    while (queue.length > 0) {
        const current = queue.shift();

        if (current[0] === end[0] && current[1] === end[1]) {
            const path = [];
            let step = current;

            while (step) {
                path.push(step);
                step = parent[step.toString()];
            }

            return path.reverse();
        }

        const neighbors = getNeighbors(current, grid);
        for (const neighbor of neighbors) {
            if (!visited.has(neighbor.toString())) {
                visited.add(neighbor.toString());
                parent[neighbor.toString()] = current;
                queue.push(neighbor);
            }
        }
    }

    return []; // Return an empty array if no path is found
}

function getNeighbors(position, grid) {
    const [x, y] = position;
    const neighbors = [];

    const directions = [
        [0, 1],   // right
        [1, 0],   // down
        [0, -1],  // left
        [-1, 0]   // up
    ];

    for (const [dx, dy] of directions) {
        const newX = x + dx;
        const newY = y + dy;

        if (grid.isValid(newX, newY)) {
            neighbors.push([newX, newY]);
        }
    }

    return neighbors;
}

export default bfs;