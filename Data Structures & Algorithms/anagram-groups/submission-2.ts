class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const anagramsList = new Map<string, string[]>
        for(const str of strs){
            const sortedStr = str.split("").sort().join("")
            if(!anagramsList.get(sortedStr)) anagramsList.set(sortedStr,[str])
            else anagramsList.get(sortedStr)!.push(str)
        }
        return [...anagramsList.values()]
    }
}
