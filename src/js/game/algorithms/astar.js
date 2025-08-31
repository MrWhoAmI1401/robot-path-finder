function astar(grid, start, end) {
    let openSet = [];
    let closedSet = [];
    openSet.push(start);

    let cameFrom = new Map();

    let gScore = new Map();
    let fScore = new Map();

    gScore.set(start, 0);
    fScore.set(start, heuristic(start, end));

    while (openSet.length > 0) {
        let current = openSet.reduce((lowest, node) => {
            if (fScore.get(node) < fScore.get(lowest)) {
                return node;
            }
            return lowest;
        });

        if (current === end) {
            return reconstructPath(cameFrom, current);
        }

        openSet = openSet.filter(node => node !== current);
        closedSet.push(current);

        let neighbors = grid.getNeighbors(current);
        for (let neighbor of neighbors) {
            if (closedSet.includes(neighbor)) {
                continue;
            }

            let tentativeGScore = gScore.get(current) + 1;

            if (!openSet.includes(neighbor)) {
                openSet.push(neighbor);
            } else if (tentativeGScore >= (gScore.get(neighbor) || Infinity)) {
                continue;
            }

            cameFrom.set(neighbor, current);
            gScore.set(neighbor, tentativeGScore);
            fScore.set(neighbor, tentativeGScore + heuristic(neighbor, end));
        }
    }

    return []; // Return an empty path if no path is found
}

function heuristic(a, b) {
    return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

function reconstructPath(cameFrom, current) {
    let totalPath = [current];
    while (cameFrom.has(current)) {
        current = cameFrom.get(current);
        totalPath.push(current);
    }
    return totalPath.reverse();
}

export { astar };