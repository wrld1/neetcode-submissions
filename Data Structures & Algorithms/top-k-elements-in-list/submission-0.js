class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const counter = {};
        const freq = Array.from({length: nums.length + 1}, () => [])

        for (let num of nums) {
           counter[num] = (counter[num] ?? 0) + 1;
        }

        for (const [key, value] of Object.entries(counter)) {
            freq[value].push(+key)
        }

        const res = [];
        for (let i = freq.length - 1; i > 0; i--) {
            for (const val of freq[i]) {
                res.push(val);
                if (res.length === k) {
                    return res;
                }
            }
        }
    }
}
