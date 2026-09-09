class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
    const frequency = new Map();

    // Count frequency
    for (const num of nums) {
        frequency.set(num, (frequency.get(num) || 0) + 1);
    }

    // Create buckets
    const buckets = Array.from(
        { length: nums.length + 1 },
        () => []
    );

    for (const [num, freq] of frequency) {
        buckets[freq].push(num);
    }

    // Get k most frequent
    const result = [];

    for (let freq = buckets.length - 1; freq >= 0; freq--) {
        for (const num of buckets[freq]) {
            result.push(num);

            if (result.length === k) {
                return result;
            }
        }
    }

    return result;
}
}
