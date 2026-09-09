class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const obj = {}
        let word

        for(const str of strs){
            word = str.split("").sort().join("")

             if(word in obj){
                obj[word].push(str)
             }else{
                obj[word] = [str]
             }   
            
        }
        return Object.values(obj)
    }
}
