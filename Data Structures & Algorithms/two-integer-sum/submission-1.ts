class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const seen = new Map<number, number>()

        for(let i= 0; i < nums.length; i++ ){
            const ele = target - nums[i]
            if(seen.has(ele)) return [i, seen.get(ele)]
            seen.set(nums[i], i)
        }
        return [];
    }
}
