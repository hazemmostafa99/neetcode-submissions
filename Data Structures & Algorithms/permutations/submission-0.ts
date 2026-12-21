class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    permute(nums: number[]): number[][] {
        const result: number[][] = [];
        const path: number[] = [];
        const used = new Set<number>();

        function backtrack(): void {
            if (path.length === nums.length) {
                result.push([...path])
                return
            }
            for (const num of nums) {
                if (used.has(num)) continue

                path.push(num)
                used.add(num)

                backtrack()

                path.pop()
                used.delete(num)
            }
        }

        backtrack();

        return result;
    }
}
