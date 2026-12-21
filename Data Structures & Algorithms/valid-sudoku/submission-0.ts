class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board: string[][]): boolean {
        const rows = Array.from({ length: 9 }, () => new Set())
        const cols = Array.from({ length: 9 }, () => new Set())
        const boxes = Array.from({ length: 9 }, () => new Set())

        for (let r = 0; r < rows.length; r++) {
            for (let c = 0; c < cols.length; c++) {
                const num = board[r][c]
                if (num === ".") continue
                const box = Math.floor(r / 3) * 3 + Math.floor(c / 3)
                if (rows[r].has(num) || cols[c].has(num) || boxes[box].has(num)) {
                    return false
                }
                rows[r].add(num)
                cols[c].add(num)
                boxes[box].add(num)
            }
        }

        return true
    }
}
