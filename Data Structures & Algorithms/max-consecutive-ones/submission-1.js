class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums) {
        let res = 0;
        let tempRes = 0;

        for (let i = 0; i <= nums.length; i++) {
            tempRes = nums[i] === 1 ? tempRes + 1 : 0;
            res = Math.max(res, tempRes);
        }

        return res;
    }
}
