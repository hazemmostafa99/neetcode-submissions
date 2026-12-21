class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsets(nums: number[]): number[][] {
        const path: number[] = []
        const result: number[][] = []

        function backtrack(index: number) {
            if (index === nums.length) {
                result.push([...path])
                return;
            }

            // choose
            path.push(nums[index])
            backtrack(index + 1)

            // Undo
            path.pop()

            // Choice 2: Skip
            backtrack(index + 1)
        }

        backtrack(0)
        return result
    }
}
