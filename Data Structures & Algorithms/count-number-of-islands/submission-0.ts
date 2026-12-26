class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid: string[][]): number {
        if (grid.length === 0) return 0;

        const rows = grid.length;
        const cols = grid[0].length;

        let count = 0

        function dfs(row: number, col: number): void {
            // Base cases
            if (
                row < 0 ||
                row >= rows ||
                col < 0 ||
                col >= cols ||
                grid[row][col] === "0"
            ) {
                return;
            }

            grid[row][col] = "0";

            dfs(row + 1, col); // Down
            dfs(row - 1, col); // Up
            dfs(row, col + 1); // Right
            dfs(row, col - 1); // Left
        }

        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
                if (grid[row][col] === "1") {
                    count++;
                    dfs(row, col);
                }
            }
        }
        return count;

    }
}
