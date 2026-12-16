class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        const formattedS = s.toLowerCase().replace(/[^a-z0-9]/g, '');
        let left = 0;
        let right = formattedS.length - 1;

        while (left < right) {
            if (formattedS[left] !== formattedS[right]) {
                return false
            }

            left++;
            right--;
        }
        
        return true;
    }
}
