class Grid {
    constructor(rows, cols) {
        this.rows = rows;
        this.cols = cols;
        this.grid = this.createGrid();
        this.obstacles = [];
    }

    createGrid() {
        let grid = [];
        for (let i = 0; i < this.rows; i++) {
            grid[i] = new Array(this.cols).fill(0);
        }
        return grid;
    }

    render() {
        // Code to render the grid on the canvas
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                // Draw each cell based on its state (0 for empty, 1 for obstacle)
            }
        }
    }

    addObstacle(row, col) {
        if (this.isValidCell(row, col)) {
            this.grid[row][col] = 1; // Mark as obstacle
            this.obstacles.push({ row, col });
        }
    }

    isValidCell(row, col) {
        return row >= 0 && row < this.rows && col >= 0 && col < this.cols;
    }

    clearObstacles() {
        this.obstacles.forEach(({ row, col }) => {
            this.grid[row][col] = 0; // Clear obstacle
        });
        this.obstacles = [];
    }
}