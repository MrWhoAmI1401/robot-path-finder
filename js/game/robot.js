class Robot {
    constructor(grid, startX, startY) {
        this.grid = grid;
        this.x = startX;
        this.y = startY;
        this.direction = 'up'; // Initial direction
    }

    move(direction) {
        this.direction = direction;
        switch (direction) {
            case 'up':
                if (this.canMove(this.x, this.y - 1)) this.y--;
                break;
            case 'down':
                if (this.canMove(this.x, this.y + 1)) this.y++;
                break;
            case 'left':
                if (this.canMove(this.x - 1, this.y)) this.x--;
                break;
            case 'right':
                if (this.canMove(this.x + 1, this.y)) this.x++;
                break;
        }
    }

    canMove(x, y) {
        return this.grid.isValidPosition(x, y);
    }

    getPosition() {
        return { x: this.x, y: this.y };
    }

    reset(startX, startY) {
        this.x = startX;
        this.y = startY;
        this.direction = 'up';
    }
}