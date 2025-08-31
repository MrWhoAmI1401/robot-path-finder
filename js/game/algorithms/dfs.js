function depthFirstSearch(grid, start, end) {
    const stack = [start];
    const visited = new Set();
    const path = [];

    while (stack.length > 0) {
        const current = stack.pop();

        if (current === end) {
            path.push(current);
            return path;
        }

        if (!visited.has(current)) {
            visited.add(current);
            path.push(current);

            const neighbors = grid.getNeighbors(current);
            for (const neighbor of neighbors) {
                if (!visited.has(neighbor)) {
                    stack.push(neighbor);
                }
            }
        } else {
            path.pop();
        }
    }

    return [];
}

export default depthFirstSearch;