class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const countFreq = new Map<number, number>

        for (const num of nums) {
            countFreq.set(num, (countFreq.get(num) ?? 0) + 1)
        }

        const buckets: number[][] = Array.from({ length: nums.length + 1 }, () => [])

        for (const [num, freq] of countFreq) {
            buckets[freq].push(num);
        }

        const result = []

        for (let i = buckets.length -1; i >= 1; i--) {
            for (const num of buckets[i]) {
                result.push(num)

                if (result.length === k) return result
            }
        }

    }
}
