class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const seen  = new Map()
        let item

        for(let i = 0; i< nums.length; i++){
            item = target - nums[i]
            if(seen.has(item)){
                return [seen.get(item), i]
            }
            seen.set(nums[i], i)
        }
    }
}
