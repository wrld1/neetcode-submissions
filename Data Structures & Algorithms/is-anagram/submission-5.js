class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length) return false;

       const firstWordArray = s.split("");
       const secondWordArray = t.split("");
       const countS = {};
       const countT = {};

       for (let i = 0; i < firstWordArray.length; i++) {
            countS[firstWordArray[i]] = (countS[firstWordArray[i]] || 0) + 1;
            countT[secondWordArray[i]] = (countT[secondWordArray[i]] || 0) + 1;
       }


        for (let c in countS){
           if (countS[c] !== countT[c]) return false;
        }

        return true;
    }
}
