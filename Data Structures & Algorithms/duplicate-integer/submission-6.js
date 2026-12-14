class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const counterObj = {};

        for (let i = 0; i < nums.length; i++) {
            if (counterObj.hasOwnProperty(nums[i])) {
                return true;
            }
            counterObj[nums[i]] = 1;
        }

        return false;
    }
}
