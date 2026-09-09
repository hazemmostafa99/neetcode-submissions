class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
         if (s.length !== t.length) {
            return false;
        }
        const str1 = {}
        const str2 = {}
        for(const char of s){
            str1[char] = (str1[char] || 0) + 1 
        }
        for(const char of t){
            str2[char] = (str2[char] || 0) + 1 
        }

     for(const key in str1){
        if(str1[key] !== str2[key]){
            return false;
        }
            
     }
     return true;


    }
}
