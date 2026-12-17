class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) return false
        const count = new Map<string, number>()

        for (const letter of s) {
            count.set(letter, (count.get(letter) ?? 0) + 1)
        }

        for (const letter of t) {
            const freq = count.get(letter) ?? 0
            if (freq === 0) return false
            count.set(letter, freq - 1)
        }
        return true;

    }
}
