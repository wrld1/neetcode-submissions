class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums) {
        let res = 0;
        let tempRes = 0;

        for (let i = 0; i <= nums.length; i++) {
            if(nums[i] === 1) {
                tempRes += 1;
            } else {
                res = Math.max(res, tempRes);
                tempRes = 0;
            }
        }

        return res;
    }
}
