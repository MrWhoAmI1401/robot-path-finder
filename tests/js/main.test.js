import { Grid } from '../../src/js/game/grid.js';
import { Robot } from '../../src/js/game/robot.js';
import { PathFinder } from '../../src/js/game/pathfinder.js';

describe('Robot Path Finder Game Tests', () => {
    let grid;
    let robot;
    let pathFinder;

    beforeEach(() => {
        grid = new Grid(5, 5); // Create a 5x5 grid
        robot = new Robot(grid);
        pathFinder = new PathFinder(grid, robot);
    });

    test('Grid should initialize correctly', () => {
        expect(grid.width).toBe(5);
        expect(grid.height).toBe(5);
        expect(grid.cells.length).toBe(5);
        expect(grid.cells[0].length).toBe(5);
    });

    test('Robot should start at the initial position', () => {
        expect(robot.position).toEqual({ x: 0, y: 0 });
    });

    test('Robot should move correctly', () => {
        robot.move('right');
        expect(robot.position).toEqual({ x: 1, y: 0 });
        robot.move('down');
        expect(robot.position).toEqual({ x: 1, y: 1 });
    });

    test('PathFinder should find a path using BFS', () => {
        grid.setObstacle(1, 1); // Set an obstacle
        const path = pathFinder.findPath('bfs', { x: 0, y: 0 }, { x: 4, y: 4 });
        expect(path).toBeDefined();
        expect(path.length).toBeGreaterThan(0);
    });

    test('PathFinder should find a path using DFS', () => {
        const path = pathFinder.findPath('dfs', { x: 0, y: 0 }, { x: 4, y: 4 });
        expect(path).toBeDefined();
        expect(path.length).toBeGreaterThan(0);
    });

    test('PathFinder should find a path using A*', () => {
        const path = pathFinder.findPath('astar', { x: 0, y: 0 }, { x: 4, y: 4 });
        expect(path).toBeDefined();
        expect(path.length).toBeGreaterThan(0);
    });
});