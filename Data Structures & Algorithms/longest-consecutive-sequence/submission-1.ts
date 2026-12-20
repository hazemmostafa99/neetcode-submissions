class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        const seen = new Set<number>(nums)

        let longest = 0

        for (const num of nums) {
            if (!seen.has(num - 1)) {
                let current = 1

                while (seen.has(num + current)) {
                    current++
                }

                longest = Math.max(current, longest)
            }
        }
        return longest
    }
}