class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const seen = new Map();

        for (let i = 0; i < nums.length; i++) {
            const foundMatch = seen.get(target - nums[i]);

            if (foundMatch !== undefined) return [foundMatch, i];

            seen.set(nums[i], i);
        }
    }
}
