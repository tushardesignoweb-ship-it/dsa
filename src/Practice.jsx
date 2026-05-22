import React from 'react'

const Practice = () => {

    const twoSum = (arr, target) => {
        let result = []
        // for (let i = 0; i < arr.length; i++) {
        //     let sum = 0
        //     for (let j = i; j < arr.length; j++) {
        //         sum = arr[i] + arr[j]
        //         if (sum == target) {
        //             result.push(arr[i], arr[j])
        //         }
        //     }
        // }

        let start = 0
        let end = arr.length - 1

        // for (let i = 0; i < arr.length; i++) {
        //     // debugger
        //     if (start !== i && arr[start] + arr[i] === target) {
        //         result.push([arr[start], arr[i]]);
        //     }

        //     // Move start pointer if current pair is greater than target
        //     if (arr[start] + arr[i] > target && start < arr.length - 1) {
        //         start++;
        //         i = start; // reset i to match new start
        //     }
        // }



        // while (start < end) {
        //     const sum = arr[start] + arr[end];
        //     if (sum === target) {
        //         result.push([arr[start], arr[end]]);
        //         start++;
        //         end--;
        //     } else if (sum < target) {
        //         start++;
        //     } else {
        //         end--;
        //     }
        // }


        const seen = new Set();

        for (let num of arr) {
            debugger
            const complement = target - num;
            if (seen.has(complement)) {
                result.push([complement, num]);
            }
            seen.add(num);
        }

        return result;

    }

    // console.log(twoSum([3, 6, 7, 8, 9, 12, 23], 15))

    const moveZerosEnd = (arr) => {
        //     let zeroes = 0
        //     let result = []

        //     for (let i = 0; i < arr.length; i++) {
        //         if (arr[i] !== 0) {
        //             result.push(arr[i])
        //         } else {
        //             zeroes++
        //         }
        //     }

        //     for (let i = 0; i < zeroes; i++) {
        //         result.push(0)
        //     }

        //     return result


        let insertPos = 0;

        for (let i = 0; i < arr.length; i++) {
            if (arr[i] !== 0) {
                debugger
                // Swap only if needed
                if (i !== insertPos) {
                    [arr[insertPos], arr[i]] = [arr[i], arr[insertPos]];
                }
                insertPos++;
            }
        }

        return arr;

    }

    // console.log(moveZerosEnd([ 1, 0, 3,0, 12, 3]))

    const maxSubArray = (nums) => {
        // let maxSum = nums[0]; // Global max
        // let currentSum = nums[0]; // Current running sum

        // for (let i = 1; i < nums.length; i++) {
        //     // Either extend the previous subarray or start a new one
        //     currentSum = Math.max(nums[i], currentSum + nums[i]);

        //     // Update global max if needed
        //     maxSum = Math.max(maxSum, currentSum);
        // }

        // return maxSum;

        let maxSum = nums[0];
        let currentSum = nums[0];
        let start = 0;
        let end = 0;
        let tempStart = 0;

        for (let i = 1; i < nums.length; i++) {
            debugger
            if (nums[i] > currentSum + nums[i]) {
                currentSum = nums[i];
                tempStart = i;
            } else {
                currentSum += nums[i];
            }

            if (currentSum > maxSum) {
                maxSum = currentSum;
                start = tempStart;
                end = i;
            }
        }

        return {
            maxSum,
            subarray: nums.slice(start, end + 1),
        };
    };

    // console.log(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4])); // Output: 6


    const productExceptSelf = (arr) => {
        const n = arr.length;
        const result = [];

        let prefix = 1;
        for (let i = 0; i < n; i++) {
            result[i] = prefix;
            prefix *= arr[i];
        }

        console.log(result);


        let suffix = 1;
        for (let i = n - 1; i >= 0; i--) {
            // debugger
            result[i] *= suffix;
            suffix *= arr[i];
        }
        console.log(result);


        return result;
    }

    // console.log(productExceptSelf([1,2,3,4]))

    const minimumWindowSubstring = (s, t) => {

        let start = 0
        let minLength = 0
        let smallCharMap = {}

        for (let i = 0; i < t.length; i++) {
            smallCharMap[t[i]] = (smallCharMap[t[i]] || 0) + 1
        }

        console.log(smallCharMap);

        for (let i = 0; i < s.length; i++) {

        }

    }

    // console.log(minimumWindowSubstring("ADOBECODEBANC", "ABC"))

    const findMedianSortedArrays = function (nums1, nums2) {
        const merged = [];
        let i = 0, j = 0;

        // Merge two sorted arrays
        while (i < nums1.length && j < nums2.length) {
            if (nums1[i] < nums2[j]) {
                merged.push(nums1[i++]);
            } else {
                merged.push(nums2[j++]);
            }
        }


        // Add remaining elements
        while (i < nums1.length) merged.push(nums1[i++]);
        while (j < nums2.length) merged.push(nums2[j++]);

        console.log(merged);

        // const len = merged.length;
        // const mid = Math.floor(len / 2);

        // if (len % 2 === 0) {
        //     return (merged[mid - 1] + merged[mid]) / 2;
        // } else {
        //     return merged[mid];
        // }
    };

    // console.log(findMedianSortedArrays([1, 3], [2, 4]))

    const threeSum = (nums) => {
        let result = [];
        nums.sort((a, b) => a - b);

        for (let i = 0; i < nums.length - 2; i++) {
            debugger
            if (i > 0 && nums[i] === nums[i - 1]) continue;

            let left = i + 1;
            let right = nums.length - 1;

            while (left < right) {
                const sum = nums[i] + nums[left] + nums[right];

                if (sum === 0) {
                    result.push([nums[i], nums[left], nums[right]]);
                    while (nums[left] === nums[left + 1]) left++;
                    while (nums[right] === nums[right - 1]) right--;
                    left++;
                    right--;
                } else if (sum < 0) {
                    left++;
                } else {
                    right--;
                }
            }
        }

        return result;
    };

    // console.log(threeSum([-1, 0, 1, 2, -1, -4]))

    const removeDuplicatsSortedArr = (arr) => {
        const charMap = {}
        let result = []
        let j = 0

        for (let i = 0; i < arr.length; i++) {
            // debugger
            charMap[arr[i]] = (charMap[arr[i]] || 0) + 1;
            if (parseInt(charMap[arr[i]]) <= 2) {
                arr[j] = arr[i]
                j++
            }
        }
        arr.length = j
        return arr
    }

    // console.log(removeDuplicatsSortedArr([1, 1, 1, 2, 2, 3]))

    const sortColors = (nums) => {

        let low = 0, mid = 0, high = nums.length - 1;

        while (mid <= high) {
            if (nums[mid] === 0) {
                [nums[low], nums[mid]] = [nums[mid], nums[low]];
                low++;
                mid++;
            } else if (nums[mid] === 1) {
                mid++;
            } else {
                [nums[mid], nums[high]] = [nums[high], nums[mid]];
                high--;
            }
        }

        return nums

    }

    // console.log(sortColors([2, 0, 2, 1, 1, 0]))

    const backspaceCompare = function (s, t) {
        function process(str) {
            let result = [];
            let index = 0;

            for (let i = 0; i < str.length; i++) {
                debugger
                if (str[i] === '#') {
                    if (index > 0) {
                        index--; // simulate backspace
                    }
                } else {
                    result[index] = str[i]; // write character
                    index++;
                }
            }

            // return the processed string manually
            let finalStr = "";
            for (let i = 0; i < index; i++) {
                finalStr += result[i];
            }

            return finalStr;
        }

        return process(s) === process(t);
    };

    // console.log(backspaceCompare("ab##", "c#d#"));

    const validPalindrome = (str) => {
        let start = 0;
        let end = str.length - 1;

        while (start < end) {
            debugger
            if (str[start] !== str[end]) {

                let skipLeft = true;
                let skipRight = true;

                // Try skipping left character
                let i = start + 1;
                let j = end;
                while (i < j) {
                    if (str[i] !== str[j]) {
                        skipLeft = false;
                        break;
                    }
                    i++;
                    j--;
                }

                // Try skipping right character
                i = start;
                j = end - 1;
                while (i < j) {
                    if (str[i] !== str[j]) {
                        skipRight = false;
                        break;
                    }
                    i++;
                    j--;
                }

                return skipLeft || skipRight;
            }
            start++;
            end--;
        }

        return true;
    };

    // console.log(validPalindrome("abca")); 

    const squareOfSorted = (arr) => {
        const result = new Array(arr.length);
        let left = 0;
        let right = arr.length - 1;
        let pos = arr.length - 1;

        while (left <= right) {
            debugger
            let leftProduct = arr[left] * arr[left];
            let rightProduct = arr[right] * arr[right];

            if (leftProduct > rightProduct) {
                result[pos] = leftProduct;
                left++;
            } else {
                result[pos] = rightProduct;
                right--;
            }
            pos--;
        }

        return result;
    };

    // console.log(squareOfSorted([-4, -1, 0, 3, 10]));

    // const targetDiffPair = (arr, k) => {
    //     let left = 0;
    //     let right = 1;

    //     while (left < right && left < arr.length && right < arr.length) {
    //         if (arr[right] - arr[left] === k) {
    //             return [arr[left], arr[right]]
    //         } else {
    //             right++;
    //             left++;
    //         }
    //     }

    // }

    const targetDiffPair = (arr, k) => {
        let left = 0;
        let right = 1;

        while (right < arr.length) {
            const diff = arr[right] - arr[left];
            if (left !== right && diff === k) {
                return [arr[left], arr[right]];
            } else if (diff < k) {
                right++;
            } else {
                left++;
            }

            if (left === right) right++;
        }

        return null;
    };

    // console.log(targetDiffPair([2, 4, 6, 10], 4));

    const productTarget = (arr, k) => {
        let left = 0
        let right = 1

        while (right < arr.length) {
            const product = arr[left] * arr[right]
            // debugger
            if (product === k) {
                return [arr[left], arr[right]]
            } else if (product > k) {
                right++;
            } else {
                left++;
            }

            if (left === right) right++;
        }
    }

    // console.log(productTarget([1, 2, 3, 8, 10], 80))

    const checkMirrorArr = (arr) => {
        let left = 0
        let right = arr.length - 1

        while (left < right) {
            if (arr[left] === arr[right]) {
                left++;
                right--;
            } else {
                return false;
            }
        }
        return true;
    }

    // console.log(checkMirrorArr([1, 2, 3, 2, 1]))

    const sumFirstAndLastDigit = (arr, k) => {
        const getFirstAndLastDigit = (num) => {
            let last = num % 10;
            let first = num;
            while (first >= 10) {
                first = Math.floor(first / 10);
            }
            return { first, last };
        }

        for (let i = 0; i < arr.length; i++) {
            let firstAndLastDigit = getFirstAndLastDigit(arr[i])
            let firstAndLastDigitCount = firstAndLastDigit?.first + firstAndLastDigit?.last;
            if (firstAndLastDigitCount === k) {
                return arr[i]
            }
        }

        return false;

    }

    // console.log(sumFirstAndLastDigit([121, 45, 73], 9))

    function mergeTwoSortedArrays(arr1, arr2) {
        const merged = [];
        let i = 0, j = 0;

        // Compare and merge
        while (i < arr1.length && j < arr2.length) {
            debugger
            if (arr1[i] < arr2[j]) {
                merged.push(arr1[i]);
                i++;
            } else {
                merged.push(arr2[j]);
                j++;
            }
        }

        console.log(merged);

        // Add remaining elements
        while (i < arr1.length) merged.push(arr1[i++]);
        while (j < arr2.length) merged.push(arr2[j++]);

        return merged;
    }

    // console.log(mergeTwoSortedArrays([1, 2, 3], [2, 5, 6]))

    const longestStringMatchFirstLastChar = (str) => {

        let left = 0
        let maxLength = 0;
        let charMap = {}

        for (let i = 0; i < str.length; i++) {
            if (charMap[str[i]]) {
                charMap[str[i]] = [...charMap[str[i]], i];
            } else {
                charMap[str[i]] = [i]
            }

        }
        console.log(charMap);

        for (let i = 0; i < Object.keys(charMap)?.length; i++) {
            let currentElm = charMap[str[i]]

            if (currentElm?.length > 0) {
                let currentFirst = currentElm[0]
                let currentLast = currentElm[currentElm?.length - 1]
                maxLength = Math.max(maxLength, currentLast - currentFirst + 1)
            }
        }

        return maxLength;
    }
    // console.log(longestStringMatchFirstLastChar("absba"));
    // console.log(longestStringMatchFirstLastChar("abscsdfadadddj"));

    function hasCycle(arr) {
        let slow = 0;
        let fast = 0;

        for (let i = 0; i < arr.length; i++) {
            debugger
            // Move slow one step
            slow = arr[slow];

            // Check if fast and its next step are in bounds
            if (arr[fast] >= arr.length || arr[arr[fast]] >= arr.length) {
                return false; // No cycle possible
            }

            // Move fast two steps
            fast = arr[arr[fast]];

            // If they meet, cycle exists
            if (slow === fast) return true;
        }

        return false; // If loop ends without meeting
    }

    // console.log(hasCycle([2, -1, 1, 2, 2]));

    const numSubarrayProductLessThanK = (nums, k) => {
        if (k <= 1) return 0;

        let left = 0;
        let product = 1;
        let count = 0;

        for (let right = 0; right < nums.length; right++) {
            debugger
            product *= nums[right];

            while (product >= k) {
                product /= nums[left];
                left++;
            }

            count += right - left + 1;
        }

        return count;
    }

    // console.log(numSubarrayProductLessThanK([10, 5, 2, 6], 100))

    const findContentChildren = function (g, s) {
        g.sort((a, b) => a - b);
        s.sort((a, b) => a - b);

        let child = 0;
        let cookie = 0;

        while (child < g.length && cookie < s.length) {
            debugger
            if (s[cookie] >= g[child]) {
                // Assign cookie to child
                child++;
            }
            // Move to next cookie
            cookie++;
        }

        return child;
    };

    // console.log(findContentChildren([1, 2, 3], [1, 1]));

    const partitionLabels = function (s) {
        const lastIndex = {};

        // Step 1: Store last index of each character
        for (let i = 0; i < s.length; i++) {
            lastIndex[s[i]] = i;
        }
        debugger
        const result = [];
        let start = 0, end = 0;

        // Step 2: Traverse the string to partition
        for (let i = 0; i < s.length; i++) {
            end = Math.max(end, lastIndex[s[i]]); // Extend partition end
            if (i === end) {
                result.push(end - start + 1); // Partition size
                start = i + 1; // Start of next partition
            }
        }

        return result;
    };

    // console.log(partitionLabels('ababcbacadefegdehijhklij'))

    const removeNthFromLast = (arr, n) => {
        let result = []

        for (let i = 0; i < arr.length; i++) {
            if (i !== arr.length - n) {
                result.push(arr[i])
            }
        }
        return result
    }

    // console.log(removeNthFromLast([1, 2, 3, 4, 5], 2))

    const findUnsortedSubarray = function (nums) {
        const n = nums.length;
        let left = 0;
        let right = n - 1;

        // Step 1: Find initial left boundary
        while (left < n - 1 && nums[left] <= nums[left + 1]) {
            left++;
        }

        if (left === n - 1) return 0; // Already sorted

        // Step 2: Find initial right boundary
        while (right > 0 && nums[right] >= nums[right - 1]) {
            right--;
        }

        debugger

        // Step 3: Find min and max in [left, right]
        let min = nums[left];
        let max = nums[left];

        for (let i = left; i <= right; i++) {
            if (nums[i] < min) min = nums[i];
            if (nums[i] > max) max = nums[i];
        }

        // Step 4: Expand to the left
        while (left > 0 && nums[left - 1] > min) {
            left--;
        }

        // Step 5: Expand to the right
        while (right < n - 1 && nums[right + 1] < max) {
            right++;
        }

        return right - left + 1;
    };

    // console.log(findUnsortedSubarray([2,6,4,8,10,9,15]))

    const checkIfExist = function (arr) {
        let seen = new Set();

        for (let num of arr) {
            debugger
            if (seen.has(num * 2) || (num % 2 === 0 && seen.has(num / 2))) {
                return true;
            }
            seen.add(num);
        }

        return false;
    };

    // console.log(checkIfExist([7, 1, 14, 11]))

    function removeDuplicates(s, k) {
        debugger
        const stack = []; // Stack to hold characters and their counts

        for (let i = 0; i < s.length; i++) {
            const currentChar = s[i];

            if (stack.length > 0 && stack[stack.length - 1].char === currentChar) {
                stack[stack.length - 1].count++;

                // Remove the entry if count reaches k
                if (stack[stack.length - 1].count === k) {
                    stack.pop();
                }
            } else {
                // Add new character with count 1
                stack.push({ char: currentChar, count: 1 });
            }
        }

        // Build the final string manually
        let result = "";
        for (let i = 0; i < stack.length; i++) {
            const { char, count } = stack[i];
            for (let j = 0; j < count; j++) {
                result += char;
            }
        }

        return result;
    }
    // console.log(removeDuplicates("deeedbbcccbdaa", 3));

    const maxNumberOfVowelsSubstring = (str, k) => {
        let vowels = { a: true, e: true, i: true, o: true, u: true, A: true, E: true, I: true, O: true, U: true }
        let vowelCount = 0
        let maxLength = 0

        for (let right = 0; right < str.length; right++) {
            debugger
            if (vowels[str[right]]) {
                vowelCount++;
            }
            if (right >= k && vowels[str[right - k]]) {
                vowelCount--;
            }
            maxLength = Math.max(maxLength, vowelCount)

        }
        return maxLength;


    }
    // console.log(maxNumberOfVowelsSubstring(('abciiidef'), 3));

    const maxPointsObtainFromCards = (arr, k) => {
        let n = arr.length;

        let leftSum = 0;
        for (let i = 0; i < k; i++) {
            leftSum += arr[i];
        }

        let maxScore = leftSum;
        let rightSum = 0;
        debugger

        for (let i = 0; i < k; i++) {
            leftSum -= arr[k - 1 - i];
            rightSum += arr[n - 1 - i];
            let currentScore = leftSum + rightSum;
            if (currentScore > maxScore) {
                maxScore = currentScore;
            }
        }

        return maxScore;
    }

    // console.log(maxPointsObtainFromCards([1, 2, 3, 4, 5, 6, 1], 3))

    const reverseVowels = (str) => {
        let vowelsIndex = [];
        let vowelsMap = { a: true, e: true, i: true, o: true, u: true, A: true, E: true, I: true, O: true, U: true };

        let arr = [];
        for (let i = 0; i < str.length; i++) {
            arr[i] = str[i];
            if (vowelsMap[str[i]]) {
                vowelsIndex.push(i);
            }
        }

        let left = 0;
        let right = vowelsIndex.length - 1;

        while (left < right) {
            let i = vowelsIndex[left];
            let j = vowelsIndex[right];

            // Swap the characters at i and j
            let temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;

            left++;
            right--;
        }

        // Convert array back to string manually
        let result = "";
        for (let i = 0; i < arr.length; i++) {
            result += arr[i];
        }

        return result;
    }

    // console.log(reverseVowels("hello"));

    // const shortestUnsortedContinuousArr = (arr) => {

    // }

    // console.log(shortestUnsortedContinuousArr([2,6,4,8,10,9,15]))

    const validMoutain = (arr) => {
        let left = 0;
        let right = 0;
        let maxLength = 0
        for (let i = 0; i < arr.length; i++) {
            // debugger
            if (arr[i - 1] < arr[i] && arr[i] > arr[i + 1]) {
                left = i;
                right = i;
                while (arr[left - 1] < arr[left]) {
                    left--;
                }
                while (arr[right + 1] < arr[right]) {
                    right++;
                }

                maxLength = Math.max(maxLength, right - left + 1);
            }
        }

        return maxLength;
    }

    // console.log(validMoutain([2, 1, 4, 7, 3, 2, 5]))
    // console.log(validMoutain([2, 2, 2]))

    const maxEraseValue = (arr) => {
        let charMap = {};
        let sum = 0;
        let left = 0;
        let maxSum = 0;

        for (let right = 0; right < arr.length; right++) {
            while (charMap[arr[right]]) {
                charMap[arr[left]]--;
                sum -= arr[left];
                if (charMap[arr[left]] === 0) {
                    delete charMap[arr[left]];
                }
                left++;
            }

            charMap[arr[right]] = (charMap[arr[right]] || 0) + 1;
            sum += arr[right];
            maxSum = Math.max(maxSum, sum);
        }

        return maxSum;
    };


    // console.log(maxEraseValue([4, 2, 4, 5, 6]))
    // console.log(maxEraseValue([5, 2, 1, 2, 5, 2, 1, 2, 5]))

    const numberOfSubstrings = (str) => {
        let left = 0;
        let count = 0;
        let result = 0;
        let charMap = { a: 0, b: 0, c: 0 };

        for (let right = 0; right < str.length; right++) {
            debugger
            charMap[str[right]]++;

            while (charMap['a'] > 0 && charMap['b'] > 0 && charMap['c'] > 0) {
                result += str.length - right;
                charMap[str[left]]--;
                left++;
            }
        }

        return result;

    }

    // console.log(numberOfSubstrings('abcabc'))

    function findMaxLength(nums) {
        const map = new Map() // key: prefixSum, value: first index it was seen
        map.set(0, -1) // Base case to handle full-length valid subarray

        let maxLen = 0
        let sum = 0

        for (let i = 0; i < nums.length; i++) {
            sum += nums[i] === 1 ? 1 : -1
            debugger
            if (map.has(sum)) {
                // Subarray from map.get(sum)+1 to i has equal 0s and 1s
                let mapSum = map.get(sum)
                maxLen = Math.max(maxLen, i - mapSum)
            } else {
                map.set(sum, i) // Store first occurrence of the sum
            }
        }

        return maxLen;
    }

    // console.log(findMaxLength([0, 1, 1, 1, 1, 1, 0, 0, 0]))

    const numSmallerByFrequency = (queries, words) => {
        let result = [];
        const findFreq = (queries) => {
            let charMap = {};
            let maxFreqCount = 0;
            let freqArr = [];

            for (let i = 0; i < queries?.length; i++) {
                maxFreqCount = 0
                if (queries[i]?.length > 0) {
                    let smallestFreq = queries[i][0];
                    for (let right = 0; right < queries[i]?.length; right++) {
                        charMap[queries[i][right]] = (charMap[queries[i][right]] || 0) + 1;
                        if (smallestFreq > queries[i][right]) {
                            smallestFreq = queries[i][right]
                        }
                    }

                    let count = 0;
                    for (let j = 0; j < queries[i]?.length; j++) {
                        if (queries[i][j] === smallestFreq) {
                            count++
                        }
                        maxFreqCount = Math.max(maxFreqCount, count)
                    }
                    count = 0;
                    freqArr.push(maxFreqCount);
                }
            }
            return freqArr;
        }

        const queriesFreqArr = findFreq(queries);
        const wordsFreqArr = findFreq(words);
        console.log(queriesFreqArr,
            wordsFreqArr);


        let wordsFreqCheckCount = 0
        for (let i = 0; i < queriesFreqArr?.length; i++) {
            for (let j = 0; j < wordsFreqArr?.length; j++) {
                if (queriesFreqArr[i] < wordsFreqArr[j]) {
                    wordsFreqCheckCount++;
                }
            }
            result.push(wordsFreqCheckCount)
            wordsFreqCheckCount = 0;
        }

        return result

    }

    // console.log(numSmallerByFrequency(["bbb", "cc"], ["a", "aa", "aaa", "aaaa"]));
    // console.log(numSmallerByFrequency(["bba", "abaaaaaa", "aaaaaa", "bbabbabaab", "aba", "aa", "baab", "bbbbbb", "aab", "bbabbaabb"], ["aaabbb", "aab", "babbab", "babbbb", "b", "bbbbbbbbab", "a", "bbbbbbbbbb", "baaabbaab", "aa"]));
    // console.log(numSmallerByFrequency(['cbd'],['zaaaz']))

    const numRescueBoats = (people, limit) => {
        const arr = people.sort((a, b) => a - b)
        let light = 0;
        let heavy = arr.length - 1;
        let count = 0

        // for (let i = 0; i < arr.length; i++) {
        while (light <= heavy) {
            let sum = arr[light] + arr[heavy];
            if (sum <= limit) {
                light++;
                heavy--;
            } else {
                heavy--
            }
            count++;
        }
        // }

        return count;

    }

    // console.log(numRescueBoats([3, 2, 2, 1], 3));

    const longestSemiRepetitiveSubstring = (str) => {
        let left = 0;
        let pairCheck = false;
        let maxLength = 0;

        for (let right = 1; right < str.length; right++) {
            debugger
            if (str[right] === str[right - 1]) {
                if (!pairCheck) {
                    pairCheck = true;
                } else {
                    while (str[left] !== str[left + 1]) {
                        left++;
                    }
                    left++;
                }
            }

            maxLength = Math.max(maxLength, right - left + 1);
        }

        return Math.max(maxLength, 1)
    };

    // console.log(longestSemiRepetitiveSubstring("524446"));

    const maxIceCream = (costs, coins) => {
        const sortedCosts = costs.sort((a, b) => a - b)
        let count = 0
        let sum = 0;
        // debugger
        for (let i = 0; i < costs.length; i++) {
            if (costs[i] > coins) {
                continue;
            }
            sum += costs[i]
            if (sum <= coins) {
                count++
            }

        }
        return count;
    }

    // console.log(maxIceCream([1, 6, 3, 1, 2, 5], 20))


    const checkIfCanBreak = function (s1, s2) {
        let arr1 = s1.split('').sort();
        let arr2 = s2.split('').sort();

        let s1BreaksS2 = true;
        let s2BreaksS1 = true;

        // Check both break conditions
        for (let i = 0; i < arr1.length; i++) {
            debugger
            if (arr1[i] < arr2[i]) {
                s1BreaksS2 = false;
            }
            if (arr2[i] < arr1[i]) {
                s2BreaksS1 = false;
            }
        }

        return s1BreaksS2 || s2BreaksS1;
    };

    // console.log(checkIfCanBreak("abc", "xya"));

    const mergeIntervals = (intervals) => {
        if (!intervals.length) return [];

        // Step 1: Sort intervals by starting time
        intervals.sort((a, b) => a[0] - b[0]);

        const result = [intervals[0]];

        for (let i = 1; i < intervals.length; i++) {
            debugger
            const last = result[result.length - 1];
            const current = intervals[i];

            // Check for overlap
            if (current[0] <= last[1]) {
                // Merge intervals
                last[1] = Math.max(last[1], current[1]);
            } else {
                // No overlap, push current
                result.push(current);
            }
        }

        return result;

    }

    // console.log(mergeIntervals([[1, 4], [2, 7], [8, 10], [15, 18]]));

    const insertInterval = (intervals, insertInterval) => {
        if (!intervals?.length) return [];

        intervals.sort((a, b) => a[0] - b[0]);

        for (let i = 0; i < intervals.length; i++) {
            if (insertInterval[0] < intervals[i][0]) {

            }
        }
    }

    // console.log(insertInterval([[1, 3], [6, 9]], [2, 5]))

    const intervalIntersection = (firstList, secondList) => {
        let i = 0, j = 0;
        const result = [];

        while (i < firstList.length && j < secondList.length) {
            debugger
            const [start1, end1] = firstList[i];
            const [start2, end2] = secondList[j];

            // Find the overlap between intervals, if any
            const start = Math.max(start1, start2);
            const end = Math.min(end1, end2);

            // If they intersect
            if (start <= end) {
                result.push([start, end]);
            }

            // Move the pointer that has the smaller end
            if (end1 < end2) {
                i++;
            } else {
                j++;
            }
        }

        return result;
    }

    // console.log(intervalIntersection([[0,2],[5,10],[13,23],[24,25]],[[1,5],[8,12],[15,24],[25,26]]));

    const burstBalloonsInterval = (arr) => {

        if (arr.length === 0) return 0;

        arr.sort((a, b) => a[1] - b[1]);

        let count = 1;
        let left = arr[0][1];

        for (let i = 1; i < arr.length; i++) {
            debugger
            if (arr[i][0] > left) {
                count++;
                left = arr[i][1];
            }
        }

        return count;
    }

    // console.log(burstBalloonsInterval([[1, 2], [3, 4], [5, 6], [7, 8]]))

    const removeCoveredIntervals = (intervals) => {
        intervals.sort((a, b) => {
            if (a[0] === b[0]) {
                return b[1] - a[1];
            }
            return a[0] - b[0];
        });

        let n = intervals.length;
        let prevEnd = intervals[0][1];

        for (let i = 1; i < intervals.length; i++) {
            debugger
            if (intervals[i][1] <= prevEnd) {
                n--;
            } else {
                prevEnd = intervals[i][1];
            }
        }

        return n;

    }

    // console.log(removeCoveredIntervals([[1, 4], [3, 6], [2, 8]]))

    function cyclicSort(nums) {
        let i = 0;

        while (i < nums.length) {
            const correctIndex = nums[i] - 1;
            debugger
            if (nums[i] !== nums[correctIndex]) {
                [nums[i], nums[correctIndex]] = [nums[correctIndex], nums[i]];
            } else {
                i++;
            }
        }

        return nums;
    }

    // console.log(cyclicSort([3, 1, 5, 4, 2]));

    return (
        <div>Practice</div>
    )
}

export default Practice;