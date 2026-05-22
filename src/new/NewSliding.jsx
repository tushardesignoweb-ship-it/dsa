import React from 'react'

const NewSliding = () => {

    const longestSubstrWithKDistinct = (str, k) => {
        let charMap = {}
        let start = 0
        let maxLength = 0
        for (let i = 0; i < str.length; i++) {
            debugger
            charMap[str[i]] = (charMap[str[i]] || 0) + 1;
            // debugger
            if (Object.keys(charMap).length > k) {
                charMap[str[start]]--;
                if (charMap[str[start]] === 0) {
                    delete charMap[str[start]];
                }
                start++;
            }

            maxLength = Math.max(maxLength, i - start + 1)
        }
        return maxLength
    }

    // console.log(longestSubstrWithKDistinct('ecebfdfdfda', 2))

    const maxSubarrSumOfK = (arr, k) => {
        let start = 0
        let maxSum = 0
        let sum = 0;
        for (let i = 0; i < arr.length; i++) {
            sum += arr[i]
            if (i - start + 1 > k) {
                sum = sum - arr[start]
                start++;
            }
            maxSum = Math.max(maxSum, sum)
        }
        return maxSum;
    }

    // console.log(maxSubarrSumOfK([2, 1, 5, 1, 3, 2, 1, 4, 6], 3))

    const minSizeSubArrSumofTarget = (arr, target) => {
        let start = 0
        let minSum = Infinity
        let sum = 0

        for (let i = 0; i < arr.length; i++) {
            sum += arr[i]
            while (sum >= target) {
                minSum = Math.min(minSum, i - start + 1)
                sum -= arr[start]
                start++;
            }

        }

        return minSum === Infinity ? 0 : minSum;
    }

    // console.log(minSizeSubArrSumofTarget([2, 3, 1, 2, 4, 4], 8))

    const longestSubArrMostK = (arr, k) => {
        let start = 0
        let maxLength = 0
        let sum = 0

        for (let i = 0; i < arr.length; i++) {
            debugger
            sum += arr[i]
            if (sum >= k) {
                sum = sum - arr[start]
                start++;
            }

            maxLength = Math.max(maxLength, i - start + 1)
        }
        return maxLength;
    }

    // console.log(longestSubArrMostK([1, 2, 1, 0, 1, 1, 0], 4))

    const fruitsIntoBasket = (arr) => {
        let start = 0
        let maxNumber = 0
        let charMap = {}

        for (let i = 0; i < arr?.length; i++) {
            // debugger
            charMap[arr[i]] = (charMap[arr[i]] || 0) + 1

            if (Object.keys(charMap)?.length > 2) {
                charMap[arr[start]]--
                if (charMap[arr[start]] == 0) {
                    delete charMap[arr[start]]
                }
                start++
            }

            maxNumber = Math.max(maxNumber, i - start + 1)
        }
        return maxNumber
    }

    // console.log(fruitsIntoBasket([1, 2, 1, 2, 3, 4, 5, 6, 7, 6, 7, 6, 7, 6, 7, 8,]))

    const maximumSubarraySum = function (nums, k) {
        let start = 0;
        let sum = 0;
        let maxSum = 0;
        let freq = {};

        for (let end = 0; end < nums.length; end++) {
            debugger
            const num = nums[end];
            freq[num] = (freq[num] || 0) + 1;
            sum += num;

            while (freq[num] > 1 || end - start + 1 > k) {
                const leftNum = nums[start];
                freq[leftNum]--;
                if (freq[leftNum] === 0) {
                    delete freq[leftNum];
                }
                sum -= leftNum;
                start++;
            }

            if (end - start + 1 === k) {
                maxSum = Math.max(maxSum, sum);
            }
        }

        return maxSum;
    };

    // console.log(maximumSubarraySum([1, 2, 1, 3, 4], 3));

    const niceSubArraysCount = (arr, k) => {
        let count = 0;
        let prefix = { 0: 1 };
        let oddCount = 0;

        for (let num of arr) {
            debugger
            if (num % 2 !== 0) {
                oddCount++;
            }

            if (prefix[oddCount - k] !== undefined) {
                count += prefix[oddCount - k];
            }

            prefix[oddCount] = (prefix[oddCount] || 0) + 1;
        }

        return count;
    };

    // console.log(niceSubArraysCount([1, 1, 2, 1, 1], 2)); // Output: 4.

    // const longestSubWithoutRepeChar = (str) => {
    //     let start = 0;
    //     let maxLength = 0;
    //     let charMap = {};

    //     for (let end = 0; end < str.length; end++) {
    //         const char = str[end];
    //         charMap[char] = (charMap[char] || 0) + 1;

    //         // Shrink the window until no duplicates
    //         while (charMap[char] > 1) {
    //             charMap[str[start]]--;
    //             if (charMap[str[start]] === 0) {
    //                 delete charMap[str[start]];
    //             }
    //             start++;
    //         }

    //         maxLength = Math.max(maxLength, end - start + 1);
    //     }

    //     return maxLength;
    // };

    // console.log(longestSubWithoutRepeChar("abcabcbbabcgdefk")); // Output: 6

    const longestSubWithoutRepeChar = (str) => {
        let start = 0;
        let maxLength = 0;
        let lastSeen = {}; // Stores last seen index of each character

        for (let i = 0; i < str.length; i++) {
            debugger
            const char = str[i];

            // Jump start ahead if the char was seen within current window
            if (lastSeen[char] >= start) {
                start = lastSeen[char] + 1;
            }

            lastSeen[char] = i;
            maxLength = Math.max(maxLength, i - start + 1);
        }

        return maxLength;
    };

    // console.log(longestSubWithoutRepeChar("abcabcbb")); // Output: 6

    const permutationString = (s1, s2) => {
        if (s1.length > s2.length) return false;

        const charMapS1 = {};
        const windowMap = {};

        // Create frequency map for s1
        for (let i = 0; i < s1.length; i++) {
            charMapS1[s1[i]] = (charMapS1[s1[i]] || 0) + 1;
        }

        const k = s1.length;

        for (let i = 0; i < s2.length; i++) {

            debugger
            // Add new char to windowMap
            const char = s2[i];
            windowMap[char] = (windowMap[char] || 0) + 1;

            // Remove char that goes out of the window
            if (i >= k) {
                const leftChar = s2[i - k];
                windowMap[leftChar]--;
                if (windowMap[leftChar] === 0) {
                    delete windowMap[leftChar];
                }
            }

            // Compare both maps
            if (i >= k - 1 && compareMaps(charMapS1, windowMap)) {
                return true;
            }
        }

        return false;
    };

    // Helper function to compare two frequency maps
    const compareMaps = (map1, map2) => {
        if (Object.keys(map1).length !== Object.keys(map2).length) return false;

        for (let key in map1) {
            if (map1[key] !== map2[key]) return false;
        }

        return true;
    };

    // console.log(permutationString("ab", "eidbaooo")); // true

    // const maxConsecutiveOnes = (arr, k) => {
    //     let start = 0
    //     let maxLength = 0
    //     let zeroCount = 0

    //     for (let end = 0; end < arr.length; end++) {
    //         debugger
    //         if (arr[end] == 0) {
    //             zeroCount++
    //         }

    //         while (zeroCount > k) {
    //             if (arr[start] === 0) {
    //                 zeroCount--;
    //             }
    //             start++;
    //         }

    //         if (zeroCount == k) {
    //             maxLength = Math.max(maxLength, end - start + 1)
    //         }

    //     }

    //     return maxLength;

    // }

    // console.log(maxConsecutiveOnes([1, 1, 1, 0, 0, 1, 0, 1, 1, 1, 0], 2))


    const maxConsecutiveOnes = (arr, k) => {
        let start = 0;
        let maxLength = 0;
        let maxStart = 0;

        const zeroIndices = new Array(arr.length); // to hold indices of 0s
        let zeroStart = 0;
        let zeroEnd = 0;

        for (let end = 0; end < arr.length; end++) {
            debugger
            if (arr[end] === 0) {
                zeroIndices[zeroEnd] = end;
                zeroEnd++;
            }

            // If more than k zeros, move start to right of the oldest zero
            if (zeroEnd - zeroStart > k) {
                start = zeroIndices[zeroStart] + 1;
                zeroStart++;
            }

            if (end - start + 1 > maxLength) {
                maxLength = end - start + 1;
                maxStart = start;
            }
        }

        // Manually copy the subarray without using .slice()
        const resultSubarray = [];
        for (let i = 0; i < maxLength; i++) {
            resultSubarray[i] = arr[maxStart + i];
        }

        return {
            length: maxLength,
            subarray: resultSubarray
        };
    };

    // console.log(maxConsecutiveOnes([1, 1, 1, 0, 0, 1, 0, 1, 1, 1, 0], 2))

    const slidingWindMax = (arr, k) => {
        const result = [];
        let max = -Infinity;
        let maxIndex = -1;

        for (let i = 0; i <= arr.length - k; i++) {
            // If current max is out of the window, recalculate
            debugger
            if (maxIndex < i) {
                max = arr[i];
                maxIndex = i;
                for (let j = i + 1; j < i + k; j++) {
                    if (arr[j] > max) {
                        max = arr[j];
                        maxIndex = j;
                    }
                }
            } else {
                // Only compare new element coming in
                if (arr[i + k - 1] > max) {
                    max = arr[i + k - 1];
                    maxIndex = i + k - 1;
                }
            }

            result.push(max);
        }

        return result;
    };

    // console.log(slidingWindMax([1, 3, -1, -3, 5, 3, 6, 7], 3))

    const MaxNumberOfVowels = (str, k) => {
        const vowels = { a: 'a', e: 'e', i: 'i', o: 'o', u: "u" }
        let start = 0;
        let currentVowels = 0;
        let maxVowels = 0;

        for (let end = 0; end < str.length; end++) {
            debugger
            if (vowels[str[end]]) {
                currentVowels++;
            }

            // Once window exceeds k, move start
            if (end - start + 1 > k) {
                if (vowels[str[start]]) {
                    currentVowels--;
                }
                start++;
            }

            // Only update max when window is valid size
            if (end - start + 1 === k) {
                maxVowels = Math.max(maxVowels, currentVowels);
            }
        }

        return maxVowels
    }

    // console.log(MaxNumberOfVowels('leetcode', 3))

    const longestSubArrAfterDeleteOnes = (arr) => {
        let start = 0;
        let zeroCount = 0;
        let maxLength = 0;

        for (let end = 0; end < arr.length; end++) {
            debugger
            if (arr[end] === 0) {
                zeroCount++;
            }

            while (zeroCount > 1) {
                if (arr[start] === 0) {
                    zeroCount--;
                }
                start++;
            }

            maxLength = Math.max(maxLength, end - start);
        }

        return maxLength;
    };


    // console.log(longestSubArrAfterDeleteOnes([1, 1, 0, 1, 1, 1, 0, 1]))

    const findAllAnagrams = (s, p) => {
        let start = 0
        let tempPobj = {}

        for (let i = 0; i < p.length; i++) {
            tempPobj[p[i]] = p[i]
        }

        

        console.log(tempPobj);
        
    }

    console.log(findAllAnagrams('cbaebabacd', 'abc'));



    return (
        <div>NewSliding</div>
    )
}

export default NewSliding