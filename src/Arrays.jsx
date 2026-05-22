import React from 'react'

const Arrays = () => {

    function longestSubarraySumEqualsK(nums, k) {
        const sumIndexMap = {}; // To store the first occurrence of each cumulative sum
        let currentSum = 0;
        let maxLength = 0;

        // Initialize the map with the base case
        sumIndexMap[0] = -1; // To handle cases where subarray starts at index 0
        debugger
        for (let i = 0; i < nums.length; i++) {
            currentSum += nums[i];

            // Check if currentSum - k exists in the map
            if ((currentSum - k) in sumIndexMap) {
                const subarrayLength = i - sumIndexMap[currentSum - k];
                maxLength = Math.max(maxLength, subarrayLength);
            }

            // Store the first occurrence of the currentSum
            if (!(currentSum in sumIndexMap)) {
                sumIndexMap[currentSum] = i;
            }
        }

        return maxLength;
    }

    // Example Usage
    // const nums = [1, 2, 3, 7, 5];
    // const k = 12;
    // console.log(longestSubarraySumEqualsK(nums, k)); // Output: 2

    let combinationSum2 = function (candidates, target) {
        candidates.sort((a, b) => a - b); // Sort to handle duplicates
        let result = [];
        const backtrack = (start, target, current) => {
            debugger
            if (target === 0) {
                result.push([...current]); // Found a valid combination
                return;
            }

            for (let i = start; i < candidates.length; i++) {
                if (i > start && candidates[i] === candidates[i - 1]) continue; // Skip duplicates
                if (candidates[i] > target) break; // No need to continue if the number exceeds the target

                current.push(candidates[i]); // Choose the current number
                backtrack(i + 1, target - candidates[i], current); // Explore further
                current.pop(); // Backtrack
            }
        };

        backtrack(0, target, []);
        return result;
    };

    let candidates = [10, 1, 2, 7, 6, 1, 5];
    let target = 8

    // console.log(combinationSum2(candidates, target));

    const longestConsecutive = function (nums) {
        if (nums.length === 0) return 0
        let count = 1;

        for (let i = 0; i < nums.length; i++) {
            for (let j = 0; j < nums.length; j++) {
                let temp = nums[i]
                if (nums[j] > nums[j + 1]) {
                    temp = nums[j + 1]
                    nums[j + 1] = nums[j]
                    nums[j] = temp;
                }
            }
        }
        console.log(nums)

        for (let i = 0; i < nums.length; i++) {
            debugger
            if (nums[i + 1] === nums[i] + 1 &&
                nums[i] > 0 &&
                nums[i + 1] > 0 &&
                nums[i] + 1 > 0 &&
                nums[i] !== nums[i + 1]
            ) {
                count++
            }
        }

        return count
    };

    // console.log(longestConsecutive([0, 0, 1, 2, 3,
    //     4, 5, 6, 7, 8]))

    // let maxArea = 0;

    // let height = [1, 8, 6, 2, 5, 4, 8, 3, 7]

    // for (let i = 0; i < height.length; i++) {
    //     for (let j = i + 1; j < height.length; j++) {
    //         let area = (j - i) * Math.min(height[i], height[j]);
    //         maxArea = Math.max(maxArea, area);
    //     }
    // }
    // console.log(maxArea); // Output: 49

    const twoStringsAnagrams = (s, t) => {

        if (s.length !== t.length) return false;

        let charCount = {};

        for (let char of s) {
            charCount[char] = (charCount[char] || 0) + 1;
        }

        for (let char of t) {
            if (!charCount[char]) return false;
            charCount[char]--;
        }

        return true;

    }

    // console.log(twoStringsAnagrams('listen', 'silent'))

    const findAllAnagrams = (str, p) => {
        const result = [];
        const pLength = p.length;
        const strLength = str.length;

        // If p is longer than str, no anagrams are possible
        if (pLength > strLength) return result;

        // Create a frequency map for p
        const targetMap = {};
        for (let char of p) {
            targetMap[char] = (targetMap[char] || 0) + 1;
        }


        // Create a frequency map for the current window in str
        const windowMap = {};;

        for (let i = 0; i < pLength; i++) {
            const char = str[i];
            windowMap[char] = (windowMap[char] || 0) + 1;
        }
        console.log(targetMap)
        console.log(windowMap)

        // Compare the initial window
        if (compareMaps(targetMap, windowMap)) {
            result.push(0);
        }

        // Slide the window through str
        for (let i = pLength; i < strLength; i++) {
            // Add the new character to the window
            const newChar = str[i];
            windowMap[newChar] = (windowMap[newChar] || 0) + 1;
            console.log(windowMap, i);

            // Remove the old character from the window
            const oldChar = str[i - pLength];
            windowMap[oldChar] -= 1;
            if (windowMap[oldChar] === 0) {
                delete windowMap[oldChar];
            }

            // Compare the updated window with the target map
            if (compareMaps(targetMap, windowMap)) {
                console.log(targetMap, windowMap, i);
                result.push(i - pLength + 1);
            }
        }



        return result;
    };

    // Helper function to compare two frequency maps
    const compareMaps = (map1, map2) => {

        if (Object.keys(map1).length !== Object.keys(map2).length) return false;
        for (const key in map1) {
            if (map1[key] !== map2[key]) return false;
        }
        return true;
    };

    // console.log(findAllAnagrams("cbaebabacdbac", "abc")); // Output: [0, 6, 10]

    const secondLargestElm = (arr) => {
        let largest = arr[0]
        let secondLargest = largest
        let thirdLargest = secondLargest;

        for (let i = 0; i < arr.length; i++) {
            if (largest < arr[i]) {
                secondLargest = largest;
                largest = arr[i]
            }
            if (arr[i] > secondLargest && arr[i] < largest) {
                thirdLargest = secondLargest
                secondLargest = arr[i]
            }
            if (arr[i] > thirdLargest && arr[i] < secondLargest) {
                thirdLargest = arr[i]
            }
        }

        console.log(thirdLargest)
    }

    // console.log(secondLargestElm([1,2,4,7,7,5]))

    const checkArraySorted = (arr) => {
        for (let i = 0; i < arr.length; i++) {
            if (arr[i] > arr[i + 1]) return false
        }
        return true;
    }
    // console.log(checkArraySorted([1, 2, 3, 4, 5]))

    const removeDuplicates = (arr) => {
        let result = [];
        let charMap = {};

        for (let i = 0; i < arr.length; i++) {
            charMap[arr[i]] = (charMap[arr[i]] || 0) + 1;
        }

        for (let key in charMap) {
            result.push(parseInt(key))
        }
        console.log(result)

    }

    // console.log(removeDuplicates([1, 1, 2, 2, 2, 3, 3])).

    const rotateArray = (arr) => {
        let first = arr[0]
        for (let i = 0; i < arr.length; i++) {
            arr[i] = arr[i + 1]
            if (i === arr.length - 1) {
                arr[arr.length - 1] = first;
            }
        }
        return arr
    }

    // console.log(rotateArray([1, 2, 3, 4, 5]))

    const rotateDPlaces = (arr, d) => {
        console.log(9 % 4)
        d = d % arr.length; // To handle cases where d > arr.length

        // Helper function to reverse a part of the array
        const reverse = (arr, start, end) => {
            while (start < end) {
                [arr[start], arr[end]] = [arr[end], arr[start]]; // Swap
                start++;
                end--;
            }
        };

        // Step 1: Reverse first `d` elements
        reverse(arr, 0, d - 1);

        // Step 2: Reverse the remaining `n-d` elements
        reverse(arr, d, arr.length - 1);
        // console.log(arr);

        // Step 3: Reverse the entire array
        reverse(arr, 0, arr.length - 1);

        console.log(arr);
    };

    let arr = [1, 2, 3, 4, 5, 6, 7];


    // console.log(rotateDPlaces([1, 2, 3, 4, 5, 6, 7], 2))

    const moveZeroes = (arr) => {
        let result = []

        for (let i = 0; i < arr.length; i++) {
            if (arr[i] !== 0) {
                result.push(arr[i])
            }
        }

        for (let i = result.length; i < arr.length; i++) {
            result[i] = 0
        }

        console.log(result);

    }

    // console.log(moveZeroes([1, 0, 2, 3, 0, 4, 0, 1]))

    const findUnion = (arr1, arr2) => {
        let charMap1 = {}
        let result = []

        for (let i = 0; i < arr1.length; i++) {
            charMap1[arr1[i]] = (charMap1[arr1[i]] || 0) + 1
        }
        // console.log(charMap1);

        for (let i = 0; i < arr2.length; i++) {
            charMap1[arr2[i]] = (charMap1[arr2[i]] || 0) + 1
        }

        console.log(charMap1);

        for (let key in charMap1) {
            result.push(parseFloat(key));
        }
        return result
    }

    // console.log(findUnion([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], [2, 3, 4, 4, 5, 11, 12]))

    const missingNumber = (arr) => {
        for (let i = 0; i < arr.length; i++) {
            if (arr[i + 1] !== arr[i] + 1) {
                return arr[i] + 1
            }
        }
    }

    // console.log(missingNumber([1, 3]))

    const maxConsecutiveOnes = (arr) => {
        let counter = 0;
        let maxLength = 0
        for (let i = 0; i < arr.length; i++) {
            if (arr[i] === 1) {
                counter++;
                maxLength = Math.max(maxLength, counter);
            } else {
                counter = 0;
            }
        }
        return maxLength;
    }

    // console.log(maxConsecutiveOnes([1, 1,1,1,1,1,0, 1, 1, 1, 1]))

    const appearOnce = (arr) => {

        let charMap = {}
        for (let i = 0; i < arr.length; i++) {
            charMap[arr[i]] = (charMap[arr[i]] || 0) + 1
        }

        for (let key in charMap) {
            if (charMap[key] === 1) {
                return charMap[key]
            }
        }
    }

    // console.log(appearOnce([4, 1, 2, 1, 2]))

    const longestSubarrayWithSumK = (arr, k) => {
        // let result = []
        // for (let i = 0; i < arr.length; i++) {
        //     let sum = 0;
        //     for (let j = i; j < arr.length; j++) {
        //         sum +=arr[j]
        //         result.push(arr[j])
        //         if(sum == k){
        //             return result;
        //         }
        //     }
        //     result = []
        // }
        let initial = 0; // Left pointer
        let sum = 0;
        let result = [];
        let maxLength = 0;
        let startIdx = -1, endIdx = -1;

        for (let start = 0; start < arr.length; start++) {
            sum += arr[start]; // Add current element

            // If sum exceeds k, move the left pointer to reduce sum
            while (sum > k && initial <= start) {
                sum -= arr[initial];
                initial++;
            }

            // If sum matches k, update the longest subarray
            if (sum === k) {
                let length = start - initial + 1;
                if (length > maxLength) {
                    maxLength = length;
                    startIdx = initial;
                    endIdx = start;
                }
            }
        }

        // Store result manually
        if (startIdx !== -1) {
            for (let i = startIdx; i <= endIdx; i++) {
                result.push(arr[i]);
            }
        }

        return result;
    };


    // console.log(longestSubarrayWithSumK([2, 3, 5, 1, 9], 10))

    const twoSum = (arr, k) => {
        for (let i = 0; i < arr.length; i++) {
            for (let j = i + 1; j < arr.length; j++) {
                if (arr[i] + arr[j] === k) {
                    return [i, j]
                }
            }
        }
    }

    // console.log(twoSum([2, 6, 5, 8, 11], 14))

    var threeSum = function (nums) {
        let result = [];
        nums.sort((a, b) => a - b); // Sort the array first (O(n log n))

        for (let i = 0; i < nums.length - 2; i++) {
            if (i > 0 && nums[i] === nums[i - 1]) continue; // Skip duplicates

            let left = i + 1, right = nums.length - 1; // Two pointers

            while (left < right) {
                let sum = nums[i] + nums[left] + nums[right];

                if (sum === 0) {
                    result.push([nums[i], nums[left], nums[right]]);
                    while (left < right && nums[left] === nums[left + 1]) left++; // Skip duplicate values
                    while (left < right && nums[right] === nums[right - 1]) right--; // Skip duplicate values
                    left++;
                    right--;
                } else if (sum < 0) {
                    left++; // Move left pointer to increase sum
                } else {
                    right--; // Move right pointer to decrease sum
                }
            }
        }

        return result;
    };


    const sortZeroOneTwo = (arr) => {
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
    }

    // console.log(sortZeroOneTwo([2,0,2,1,1,0]))

    const majorityElement = (arr) => {
        let sum = arr.length / 2
        let char

        for (let i = 0; i < arr.length; i++) {

        }
    }

    // console.log(majorityElement([2, 2, 1, 1, 1, 2, 2]))

    var maxSubArray = function (nums) {
        debugger
        let maxSum = nums[0];
        let currentSum = nums[0];
        let start = 0, end = 0, tempStart = 0;

        for (let i = 1; i < nums.length; i++) {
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

        // Construct the subarray manually without using slice()
        let maxSubarray = [];
        for (let i = start; i <= end; i++) {
            maxSubarray.push(nums[i]);
        }

        return { maxSum, maxSubarray };
    };

    // console.log(maxSubArray([-2,1,-3,4,-1,2,1,-5,4]))

    var maxProfit = function (prices) {
        if (prices.length === 0) return 0;
        let minPrice = prices[0];
        let maxProfit = 0;

        for (let i = 1; i < prices.length; i++) {
            if (prices[i] < minPrice) {
                minPrice = prices[i];
            } else if (prices[i] - minPrice > maxProfit) {
                maxProfit = prices[i] - minPrice;
            }
        }

        return maxProfit;
    };

    const leadersArr = (arr) => {
        let leaders = []
        for (let i = 0; i < arr.length; i++) {
            let flag = true

            for (let j = i + 1; j < arr.length; j++) {
                if (arr[i] < arr[j]) {
                    flag = false
                    break;
                }
            }
            if (flag) {
                leaders.push(arr[i])
            }
        }
        return leaders
    }

    // console.log(leadersArr([10, 22, 12, 3, 0, 6]))

    const consecutiveNum = (arr) => {
        arr.sort((a, b) => a - b)
        console.log(arr)

        let maxLength = 0;
        let count = 0
        for (let i = 0; i < arr.length; i++) {
            if (arr[i] === arr[i + 1]) continue; // Skip duplicates
            if (arr[i] + 1 === arr[i + 1]) {
                count++
            } else {
                count = 0
            }
            if (count > maxLength) {
                maxLength = count
                // count = 0
            }
        }
        return maxLength + 1;
    }

    // console.log(consecutiveNum([205,3, 203, 100,204, 200, 5, 202, 1, 201, 4]))

    const setMatrix = (grid) => {

        const rows = grid.length;
        const cols = grid[0].length;

        const directions = [
            [0, 1],
            [0, -1],
            [1, 0],
            [-1, 0],
        ]

        let queue = []

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (grid[r][c] === 0) {
                    queue.push([r, c])
                }
            }
        }

        while (queue?.length > 0) {
            const [row, col] = queue.shift();

            for (const [dr, dc] of directions) {
                const newRow = row + dr;
                const newCol = col + dc;

                if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols && grid[newRow][newCol] == 1) {
                    grid[newRow][newCol] = 0
                }
            }
        }

        return grid;

    }

    // console.log(setMatrix([
    //     [1, 1, 1],
    //     [1, 0, 1],
    //     [1, 1, 1]
    // ]))

    const maxSubArraySum = (nums, k) => {
        let left = 0, right = 0;
        let sum = 0, count = 0;

        while (right < nums.length) {
            sum += nums[right]; // Expand window from right

            // If sum exceeds `k`, shrink window from left
            while (left <= right && sum > k) {
                sum -= nums[left];
                left++;
            }

            // If sum equals k, increase count
            if (sum === k) {
                count++;
            }

            right++; // Expand the window
        }

        return count;
    }

    // const longestSubarrayWithZeroSum = (arr) => {
    //     let sumIndex = {}; // Object to store prefix sum indices
    //     let sum = 0, maxLen = 0;

    //     sumIndex[0] = -1; // Handle case where subarray starts from index 0

    //     for (let i = 0; i < arr.length; i++) {
    //         sum += arr[i];

    //         if (sumIndex.hasOwnProperty(sum)) {
    //             console.log(sumIndex, sum)
    //             maxLen = Math.max(maxLen, i - sumIndex[sum]);
    //         } else {
    //             sumIndex[sum] = i;
    //         }
    //     }

    //     console.log(sumIndex);


    //     return maxLen;
    // };

    // console.log(longestSubarrayWithZeroSum([9, -3, 3, -1, 6, -5]))

    function quickSort(arr) {
        if (arr.length <= 1) return arr; // Base case: already sorted

        let pivot = arr[arr.length - 1]; // Choosing last element as pivot
        let left = [];  // Elements smaller than pivot
        let right = []; // Elements greater than pivot

        for (let i = 0; i < arr.length - 1; i++) {
            if (arr[i] < pivot) {
                left.push(arr[i]);
            }
            else {
                right.push(arr[i]);
            }
        }

        return [...quickSort(left), pivot, ...quickSort(right)];
    }

    // console.log(quickSort([3, 6, 8, 10, 1, 2]));

    const mergeIntervalsSort = (arr) => {
        if (arr.length <= 1) return arr; // Base case: already sorted

        let pivot = arr[arr.length - 1]; // Choosing last element as pivot
        let left = [];  // Elements smaller than pivot
        let right = []; // Elements greater than pivot

        for (let i = 0; i < arr.length - 1; i++) {
            if (arr[i][0] < pivot[0]) {
                left.push(arr[i]);
            }
            else {
                right.push(arr[i]);
            }
        }

        return [...mergeIntervalsSort(left), pivot, ...mergeIntervalsSort(right)];

    }

    const mergeIntervals = (arr) => {
        let intervals = mergeIntervalsSort(arr)

        let result = [intervals[0]];
        debugger
        // Step 2: Iterate through intervals and merge if necessary
        for (let i = 1; i < intervals.length; i++) {
            let last = result[result.length - 1]; // Get last merged interval
            let current = intervals[i];

            if (current[0] <= last[1]) {
                // Merge intervals by updating the end time
                last[1] = Math.max(last[1], current[1]);
            } else {
                // No overlap, push to result
                result.push(current);
            }
        }

        return result;
    }

    // console.log(mergeIntervals([[1, 3],  [8, 10], [2, 6], [15, 18]]))

    var merge = function (nums1, m, nums2, n) {

        for (let i = 0; i < m + n; i++) {
            if (nums2[i]) {
                nums1[i + m] = nums2[i]
            }
        }

        console.log(nums1)

        for (let i = 0; i < nums1.length; i++) {
            for (let j = 0; j < nums1.length; j++) {
                if (nums1[j] > nums1[j + 1]) {
                    let temp = nums1[j]
                    nums1[j] = nums1[j + 1]
                    nums1[j + 1] = temp
                }
            }
        }

        console.log(nums1)
    };

    function removeDuplicatesArr(nums) {
        let seen = {}; // Using an object instead of a Map
        let index = 0; // Position to overwrite non-duplicate values

        for (let i = 0; i < nums.length; i++) {
            if (!seen[nums[i]]) {
                seen[nums[i]] = true; // Mark as seen
                nums[index] = nums[i]; // Overwrite in-place
                index++; // Move the write pointer
            }
        }

        return nums; // New length of the array
    }

    const repeatingAndMissing = (arr) => {

        let charMap = {};
        let duplicatesArr = {}
        let result = []
        let index = 0;

        for (let i = 0; i < arr.length; i++) {
            duplicatesArr[arr[i]] = (duplicatesArr[arr[i]] || 0) + 1
            if (!charMap[arr[i]]) { // If not seen before, store it
                charMap[arr[i]] = true;
                arr[index] = arr[i];
                index++;
            }
        }

        for (const key in duplicatesArr) {
            if (parseInt(duplicatesArr[key]) > 1) {
                result.push(parseInt(key))
            }
        }


        arr.length = index; // Resize the array to remove extra elements

        arr.sort((a, b) => a - b);

        let foundMissing = false
        for (let i = 0; i < arr.length - 1; i++) {
            if (arr[i + 1] !== arr[i] + 1) {
                foundMissing = true
                result.push(arr[i] + 1)
            }
        }

        if (!foundMissing) {
            result.push(arr[arr.length - 1] + 1)
        }

        return result

    }

    // console.log(repeatingAndMissing([3,1,2,5,4,6,7,5]))

    const maxProductSum = (arr) => {
        // let maxSum = 1;

        // for (let i = 0; i < arr.length; i++) {
        //     // debugger
        //     let sum = 1
        //     for (let j = i; j < arr.length; j++) {
        //         sum *= arr[j]
        //         if (sum > maxSum) {
        //             maxSum = sum
        //         }
        //     }
        // }
        // return maxSum;

        // ----------------------------

        if (arr.length === 0) return 0;

        let maxProd = arr[0];
        let forwardProd = 1;
        let backwardProd = 1;

        for (let i = 0; i < arr.length; i++) {
            // Forward Pass (Left to Right)
            forwardProd *= arr[i];
            maxProd = Math.max(maxProd, forwardProd);
            if (forwardProd === 0) forwardProd = 1;

            // Backward Pass (Right to Left)
            backwardProd *= arr[arr.length - 1 - i];
            maxProd = Math.max(maxProd, backwardProd);
            if (backwardProd === 0) backwardProd = 1;
        }

        return maxProd;

    }

    // console.log(maxProductSum([1,2,3,4,5,0])).

    const countInversions = (arr) => {
        let inversions = 0;
        for (let i = 0; i < arr.length; i++) {
            for (let j = i; j < arr.length; j++) {
                if (arr[i] > arr[j]) {
                    inversions++;
                }
            }
        }
        return inversions;
    }

    // console.log(countInversions([5, 4, 3, 2, 1]))

    // BINARY SEARCH------------------------

    const findElm = (arr, target) => {
        let low = 0
        let high = arr.length - 1

        while (low <= high) {

            const mid = Math.floor((low + high) / 2);
            if (arr[mid] === target) {
                return arr[mid]
            } else if (arr[mid] > target) {
                high = mid - 1
            } else {
                low = mid + 1
            }
        }
    }

    // console.log(findElm([3, 4, 6, 7, 9, 12, 16, 17], 6))

    const findLowerBound = (arr, x) => {
        let lowerBound = -1;
        let low = 0;
        let high = arr.length - 1;

        while (low <= high) {
            const mid = Math.floor((low + high) / 2);

            if (arr[mid] >= x) {
                lowerBound = mid;
                high = mid - 1;
            } else {
                low = mid + 1;
            }
        }

        return lowerBound;
    };

    // console.log(findLowerBound([1, 2, 2, 3], 2));

    const insertPosition = (arr, target) => {
        let low = 0;
        let high = arr.length - 1;

        while (low <= high) {
            const mid = Math.floor((low + high) / 2)

            if (arr[mid] === target) {
                return mid
            } else if (arr[mid] > target) {
                high = mid - 1
            } else {
                low = mid + 1
            }
        }

        return low;

    }

    // console.log(insertPosition([1, 2, 4, 7], 8))

    const floorAndCeil = (arr, x) => {
        let low = 0;
        let high = arr.length - 1;

        let floor = arr[0];
        let ceil = arr[arr.length - 1];

        while (low <= high) {
            const mid = Math.floor((low + high) / 2)

            if (arr[mid] <= x) {
                floor = arr[mid]
                low = mid + 1;
            } else if (arr[mid] >= x) {
                ceil = arr[mid]
                high = mid - 1
            } else {
                high = mid - 1
            }
        }
        return { floor, ceil }
    }

    // console.log(floorAndCeil([3, 4, 4, 7, 8, 10], 5))

    const lastOccurence = (arr, x) => {
        let low = 0
        let high = arr.length - 1
        let lastOccurenceCount = 0;

        while (low <= high) {
            const mid = Math.floor((low + high) / 2)
            if (arr[mid] === x) {
                if (mid > lastOccurenceCount) {
                    lastOccurenceCount = mid
                }
                low = mid + 1
            } else if (arr[mid] > x) {
                high = mid - 1
            } else {
                low = mid + 1
            }
        }

        return lastOccurenceCount || -1
    }

    // console.log(lastOccurence([3, 4, 13, 13, 13, 20, 40], 13))

    const countOccurrence = (arr, x) => {
        const findFirst = () => {
            let low = 0, high = arr.length - 1, first = -1;
            while (low <= high) {
                const mid = Math.floor((low + high) / 2);
                if (arr[mid] === x) {
                    first = mid;
                    high = mid - 1;
                } else if (arr[mid] > x) {
                    high = mid - 1;
                } else {
                    low = mid + 1;
                }
            }
            return first;
        };

        const findLast = () => {
            let low = 0, high = arr.length - 1, last = -1;
            while (low <= high) {
                const mid = Math.floor((low + high) / 2);
                if (arr[mid] === x) {
                    last = mid;
                    low = mid + 1;
                } else if (arr[mid] > x) {
                    high = mid - 1;
                } else {
                    low = mid + 1;
                }
            }
            return last;
        };

        const first = findFirst();
        const last = findLast();

        if (first === -1) return 0;
        return last - first + 1;
    };

    // console.log(countOccurrence([2, 2, 3, 3, 3, 3, 5, 6, 7], 3));

    const searchInRotated = (arr, x) => {
        const findPivot = () => {
            let low = 0, high = arr.length - 1;
            while (low < high) {
                const mid = Math.floor((low + high) / 2);
                if (arr[mid] > arr[high]) {
                    low = mid + 1;
                } else {
                    high = mid;
                }
            }
            return low;
        };

        const binarySearch = (low, high) => {
            while (low <= high) {
                const mid = Math.floor((low + high) / 2);
                if (arr[mid] === x) return mid;
                if (arr[mid] < x) {
                    low = mid + 1;
                } else {
                    high = mid - 1;
                }
            }
            return -1;
        };

        const pivot = findPivot()

        if (x >= arr[pivot] && x <= arr[arr.length - 1]) {
            return binarySearch(pivot, arr.length - 1);
        } else {
            return binarySearch(0, pivot - 1);
        }
    }

    // console.log(searchInRotated([4, 5, 6, 7, 0, 1, 2], 7))

    const minSortedArray = (arr) => {
        let low = 0;
        let high = arr.length - 1;

        while (low <= high) {
            const mid = Math.floor((low + high) / 2)

            if (arr[mid] > arr[mid + 1]) {
                low = mid + 1
            } else {
                high = mid - 1
            }
        }
        return arr[low]
    }

    // console.log(minSortedArray([4,5,6,7,0,1,2,3]));

    const rotationCount = (arr) => {

        let low = 0
        let high = arr.length - 1;
        while (low <= high) {
            const mid = Math.floor((low + high) / 2)
            if (arr[mid] > arr[mid + 1]) {
                low = mid + 1
            } else {
                high = mid - 1
            }
        }
        return low
    }

    // console.log(rotationCount([3,4,5,1,2]))

    function squareRoot(x) {
        if (x < 2) return x;

        let low = 1, high = x;
        let ans = 0;

        while (low <= high) {
            let mid = Math.floor((low + high) / 2);

            if (mid * mid === x) {
                return mid;
            } else if (mid * mid < x) {
                ans = mid;
                low = mid + 1;

            } else {
                high = mid - 1;
            }
        }

        return ans;
    }

    // console.log(squareRoot(25));

    const reversePalindrome = (str) => {
        let newStr = ""
        let whiteSpaces = [0]
        for (let i = 0; i < str.length; i++) {
            newStr += str[str.length - 1 - i]
            if (newStr[i] === " ") {
                whiteSpaces.push(i)
            }
        }

        const reverseString = (str) => {
            let reversed = "";
            for (let i = str.length - 1; i >= 0; i--) {
                reversed += str[i];
            }
            return reversed;
        };


        whiteSpaces.push(str.length - 1)


        let temp = ""
        for (let i = 0; i < whiteSpaces?.length; i++) {
            let e = ""
            for (let j = whiteSpaces[i]; j <= whiteSpaces[i + 1]; j++) {
                e += newStr[j]
            }
            temp += reverseString(e)
        }

        return temp;
    }

    // console.log(reversePalindrome("this is an amazing program"))

    const anagrams = (str1, str2) => {
        if (str1.length !== str2.length) return false;

        let charMap = {};

        for (let i = 0; i < str1.length; i++) {
            charMap[str1[i]] = (charMap[str1[i]] || 0) + 1;
        }

        for (let i = 0; i < str2.length; i++) {
            if (!charMap[str2[i]]) return false;
            charMap[str2[i]]--;
        }

        return true;
    };


    // console.log(anagrams('aacc', 'ccac'));

    // let start = 0, maxLength = 1;

    // const expandAroundCenter = (left, right) => {
    //     while (left >= 0 && right < s.length && s[left] === s[right]) {
    //         if (right - left + 1 > maxLength) {
    //             start = left;
    //             maxLength = right - left + 1;
    //         }
    //         left--;
    //         right++;
    //     }
    // };

    //     for (let i = 0; i < s.length; i++) {
    //         expandAroundCenter(i, i);
    //         expandAroundCenter(i, i + 1);
    //     }

    //     let result = "";
    //     for (let i = start; i < start + maxLength; i++) {
    //         result += s[i];
    //     }

    //     return result;
    // // }

    // function isValid(s) {
    //     const stack = [];
    //     let top = 0;

    //     for (let i = 0; i < s.length; i++) {
    //         const ch = s[i];

    //         if (ch === '(' || ch === '{' || ch === '[') {
    //             stack[top++] = ch; // push
    //         } else {
    //             if (top === 0) return false;

    //             const last = stack[top - 1];

    //             if (
    //                 (ch === ')' && last !== '(') ||
    //                 (ch === '}' && last !== '{') ||
    //                 (ch === ']' && last !== '[')
    //             ) {
    //                 return false;
    //             }

    //             top--; // pop
    //         }
    //     }

    //     return top === 0;
    // }
    // console.log(isValid("{({})}"))

    function isValid(s) {
        const stack = [];
        let top = 0;
        debugger

        for (let i = 0; i < s.length; i++) {
            const ch = s[i];

            if (ch === '(' || ch === '{' || ch === '[') {
                stack[top++] = ch; // push
            } else {
                if (top === 0) return false;

                const last = stack[top - 1];

                if (
                    (ch === ')' && last !== '(') ||
                    (ch === '}' && last !== '{') ||
                    (ch === ']' && last !== '[')
                ) {
                    return false;
                }

                top--; // pop
            }
        }

        return top === 0;
    }

    // console.log(isValid('{({})}'));

    function flattenArray(arr) {
        let result = [];

        function isArray(x) {
            return typeof x === 'object' && x !== null && (x + '') === x.toString();
        }

        function helper(input) {
            debugger




            for (let i = 0; i < input.length; i++) {
                if (
                    typeof input[i] === 'object' &&
                    input[i] !== null &&
                    typeof input[i].length === 'number'
                ) {
                    helper(input[i]); // nested array
                } else {
                    result[result.length] = input[i]; // manually add to result
                }
            }
        }

        helper(arr);
        return result;
    }

    const nested = [1, [2, [3, [4, 5]], 6], 7];
    // const flat = flattenArray(nested);
    //   console.log(flat); 

    const nextGreater = (arr) => {
        const result = new Array(arr.length).fill(-1);
        const stack = [];

        for (let i = 0; i < arr.length; i++) {
            // Pop all elements smaller than current element
            while (stack.length > 0 && arr[i] > arr[stack[stack.length - 1]]) {
                console.log(stack);
                const index = stack.pop();
                console.log(index);
                result[index] = arr[i];
            }
            stack.push(i); // Push current index
        }

        return result;
    };

    // console.log(nextGreater([3, 10, 4, 2, 1, 2, 6, 1, 7, 2, 9]));


    function twoSumOPt() {
        let arr = [3, 1, 5, 4, 2]
        let target = 9
        const seen = {};
        debugger

        for (let i = 0; i < arr.length; i++) {
            const complement = target - arr[i];

            if (seen[complement] !== undefined) {
                return [seen[complement], i];
            }

            seen[arr[i]] = i;
        }

        return null; // No pair found
    }

    // console.log(twoSumOPt(arr, target))

    // function moveZeroes(nums) {
    //     let lastNonZeroIndex = 0;

    //     // Step 1: Move all non-zero elements to the front
    //     for (let i = 0; i < nums.length; i++) {
    //         if (nums[i] !== 0) {
    //             nums[lastNonZeroIndex] = nums[i];
    //             lastNonZeroIndex++;
    //        }
    //     }

    //     // Step 2: Fill the rest with 0s
    //     for (let i = lastNonZeroIndex; i < nums.length; i++) {
    //         nums[i] = 0;
    //     }

    //     return nums;
    // }  

    var maxProfit = function (prices) {
        let minPrice = Infinity;
        let maxProfit = 0;

        for (let i = 0; i < prices.length; i++) {
            debugger
            if (prices[i] < minPrice) {
                minPrice = prices[i];
            }

            let profit = prices[i] - minPrice;

            if (profit > maxProfit) {
                maxProfit = profit;
            }
        }

        return maxProfit;
    };
    // console.log(maxProfit([7,1,5,3,6,4]));

    var nextPermutation = function (nums) {
        let i = nums.length - 2;

        while (i >= 0 && nums[i] >= nums[i + 1]) {
            i--;
        }

        if (i >= 0) {
            debugger
            let j = nums.length - 1;
            while (nums[j] <= nums[i]) {
                j--;
            }
            [nums[i], nums[j]] = [nums[j], nums[i]];
        }

        let left = i + 1;
        let right = nums.length - 1;
        while (left < right) {
            debugger
            [nums[left], nums[right]] = [nums[right], nums[left]];
            left++;
            right--;
        }
    };

    // console.log(nextPermutation([1, 2, 3]));

    var rotate = function (matrix) {
        const n = matrix.length;

        // Step 1: Transpose the matrix
        for (let i = 0; i < n; i++) {
            for (let j = i + 1; j < n; j++) {
                debugger
                const temp = matrix[i][j];
                matrix[i][j] = matrix[j][i];
                matrix[j][i] = temp;
            }
        }

        console.log(matrix);

        // Step 2: Reverse each row manually
        for (let i = 0; i < n; i++) {
            debugger
            let left = 0;
            let right = n - 1;

            while (left < right) {
                const temp = matrix[i][left];
                matrix[i][left] = matrix[i][right];
                matrix[i][right] = temp;

                left++;
                right--;
            }
        }

        return matrix;
    };

    // console.log(rotate([
    //     [1, 2, 3],
    //     [4, 5, 6],
    //     [7, 8, 9]
    // ]));

    var spiralOrder = function (matrix) {
        const result = [];
        let top = 0;
        let bottom = matrix.length - 1;
        let left = 0;
        let right = matrix[0].length - 1;

        while (top <= bottom && left <= right) {
            debugger
            for (let i = left; i <= right; i++) {
                result.push(matrix[top][i]);
            }
            top++;

            for (let i = top; i <= bottom; i++) {
                result.push(matrix[i][right]);
            }
            right--;

            if (top <= bottom) {
                for (let i = right; i >= left; i--) {
                    result.push(matrix[bottom][i]);
                }
                bottom--;
            }

            if (left <= right) {
                for (let i = bottom; i >= top; i--) {
                    result.push(matrix[i][left]);
                }
                left++;
            }
        }

        return result;
    };

    // console.log(spiralOrder([
    //     [1, 2, 3],
    //     [4, 5, 6],
    //     [7, 8, 9]
    // ]));

    function maxLen(arr) {
        const map = new Map();  // prefixSum -> firstIndex
        let sum = 0;
        let maxLength = 0;

        for (let i = 0; i < arr.length; i++) {
            sum += arr[i];

            // Case 1: If sum == 0, subarray from 0..i has sum 0
            if (sum === 0) {
                maxLength = i + 1;
            }
            debugger
            // Case 2: If this sum was seen before
            if (map.has(sum)) {
                const prevIndex = map.get(sum);
                maxLength = Math.max(maxLength, i - prevIndex);
            } else {
                // Store first occurrence of this prefix sum
                map.set(sum, i);
            }
        }

        return maxLength;
    }

    // console.log(maxLen([15, -2, 2, -8, 1, 7, 10, 23]));

    var merge = function (intervals) {
        if (intervals.length === 0) return [];

        intervals.sort((a, b) => a[0] - b[0]);

        let result = [intervals[0]];

        for (let i = 1; i < intervals.length; i++) {
            debugger
            let last = result[result.length - 1];
            let current = intervals[i];

            if (current[0] <= last[1]) {
                last[1] = Math.max(last[1], current[1]);
            } else {
                result.push(current);
            }
        }

        return result;
    };

    // console.log(merge([[1,3],[2,6],[8,10],[15,18]]));

    const findMissingRepeatingNumbers = (arr) => {
        let mapCount = {}
        for (let i = 0; i < arr.length; i++) {
            mapCount[arr[i]] = (mapCount[arr[i]] || 0) + 1;
        }
        let missing, repeating;

        for (let i = 1; i <= arr.length; i++) {
            if (!mapCount[i]) {
                missing = i;
            } else if (mapCount[i] > 1) {
                repeating = i;
            }
        }

        return [repeating, missing];

    }

    // console.log(findMissingRepeatingNumbers([3, 5, 4, 1, 1]));

    const numberOfInversions = (arr) => {
        let inversionCount = 0
        for (let i = 0; i < arr.length; i++) {
            for (let j = i; j < arr.length; j++) {
                if (arr[i] > arr[j] && i < j) {
                    inversionCount++;
                }
            }
        }
        return inversionCount;
    };

    // console.log(numberOfInversions([2, 3, 7, 1, 3, 5]));

    var maxProduct = function (nums) {
        let maxProd = nums[0];
        let minProd = nums[0];
        let result = nums[0];

        for (let i = 1; i < nums.length; i++) {
            debugger
            if (nums[i] < 0) {
                // Swap maxProd and minProd if the current number is negative
                [maxProd, minProd] = [minProd, maxProd];
            }

            // Calculate the max and min product up to the current index
            maxProd = Math.max(nums[i], nums[i] * maxProd);
            minProd = Math.min(nums[i], nums[i] * minProd);

            // Update the result with the maximum product found so far
            result = Math.max(result, maxProd);
        }

        return result;
    };

    // console.log(maxProduct([2, 3, -2, 4]));

    const searchRotated = (nums, target) => {
        let low = 0, high = nums.length - 1;

        while (low <= high) {
            let mid = Math.floor((low + high) / 2);
            debugger
            // 🎯 Case 1: Found the target
            if (nums[mid] === target) return mid;

            // 🧩 Case 2: Left half is sorted
            if (nums[low] <= nums[mid]) {
                // check if target is in the left sorted half
                if (nums[low] <= target && target < nums[mid]) {
                    high = mid - 1; // search left
                } else {
                    low = mid + 1; // search right
                }
            }
            // 🧩 Case 3: Right half is sorted
            else {
                if (nums[mid] < target && target <= nums[high]) {
                    low = mid + 1; // search right
                } else {
                    high = mid - 1; // search left
                }
            }
        }

        return -1; // not found
    }

    // console.log(searchRotated([4, 5, 6, 7, 0, 1, 2], 0));

    var minEatingSpeed = function (piles, h) {
        let low = 1;
        let high = Math.max(...piles);

        while (low < high) {
            debugger
            let mid = Math.floor((low + high) / 2);
            let hours = 0;

            for (let pile of piles) {
                hours += Math.ceil(pile / mid);
            }

            if (hours <= h) {
                // She can finish in time — try a slower speed
                high = mid;
            } else {
                // Too slow — need to eat faster
                low = mid + 1;
            }
        }

        return low;

    };

    // console.log(minEatingSpeed([30, 11, 23, 4, 20], 5));

    var minDays = function (bloomDay, m, k) {
        const n = bloomDay.length;
        if (m * k > n) return -1; // not enough flowers

        let low = Math.min(...bloomDay);
        let high = Math.max(...bloomDay);

        // Helper: can we make m bouquets by this day?
        const canMake = (day) => {
            debugger
            let bouquets = 0, flowers = 0;
            for (let d of bloomDay) {
                if (d <= day) {
                    flowers++;
                    if (flowers === k) {
                        bouquets++;
                        flowers = 0;
                    }
                } else {
                    flowers = 0;
                }
            }
            return bouquets >= m;
        };

        // Binary Search
        while (low < high) {
            debugger
            const mid = Math.floor((low + high) / 2);
            if (canMake(mid)) {
                high = mid;  // can make, try fewer days
            } else {
                low = mid + 1;  // need more days
            }
        }

        return low;
    };

    // console.log(minDays([7,7,7,7,12,7,7], 2, 3));

    var longestPalindrome = function (s) {
        let n = s.length;
        if (n === 0) return "";

        let start = 0;
        let maxLen = 1;

        // loop through each character as potential center
        for (let i = 0; i < n; i++) {
            // Odd length palindrome: center at i
            let left = i;
            let right = i;
            debugger
            while (left >= 0 && right < n && s[left] === s[right]) {
                let currentLen = right - left + 1;
                if (currentLen > maxLen) {
                    start = left;
                    maxLen = currentLen;
                }
                left--;
                right++;
            }

            // Even length palindrome: center between i and i+1
            left = i;
            right = i + 1;

            while (left >= 0 && right < n && s[left] === s[right]) {
                let currentLen = right - left + 1;
                if (currentLen > maxLen) {
                    start = left;
                    maxLen = currentLen;
                }
                left--;
                right++;
            }
        }

        // Build the result manually (no substring/slice)
        let result = "";
        for (let i = start; i < start + maxLen; i++) {
            result += s[i];
        }

        return result;
    };

    // console.log(longestPalindrome("babad"));

    var maxArea = function (height) {
        let left = 0;
        let right = height.length - 1;
        let maxArea = 0;

        while (left < right) {
            debugger
            let width = right - left;
            let minHeight = Math.min(height[left], height[right]);
            let area = width * minHeight;
            maxArea = Math.max(maxArea, area);

            // Move the smaller pointer
            if (height[left] < height[right]) {
                left++;
            } else {
                right--;
            }
        }

        return maxArea;
    };

    // console.log(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]));


    var sortedSquares = function (nums) {
        let left = 0
        let right = nums.length - 1
        let result = new Array(nums.length)
        let index = nums.length - 1

        while (left <= right) {
            debugger
            let leftSquare = nums[left] * nums[left]
            let rightSquare = nums[right] * nums[right]

            if (leftSquare > rightSquare) {
                result[index] = leftSquare
                left++
            } else {
                result[index] = rightSquare
                right--
            }
            index--
        }

        return result
    };


    // console.log(sortedSquares([-4, -1, 0, 3, 10]));

    var removeDuplicatess = function (nums) {
        let i = 0;

        for (let j = 1; j < nums.length; j++) {
            debugger
            if (nums[j] !== nums[i]) {
                i++;
                nums[i] = nums[j];
            }
        }

        return i + 1;
    };

    // console.log(removeDuplicatess([1, 1, 2, 2, 3, 4, 4]));

    var sortArrayByParity = function (nums) {
        let left = 0;
        let right = nums.length - 1;

        while (left < right) {
            debugger
            if (nums[left] % 2 > nums[right] % 2) {
                // swap
                let temp = nums[left];
                nums[left] = nums[right];
                nums[right] = temp;
            }

            if (nums[left] % 2 === 0) left++;
            if (nums[right] % 2 === 1) right--;
        }

        return nums;
    };

    // console.log(sortArrayByParity([3, 1, 2, 4]));

    const twoSumLessThanK = (arr, k) => {
        arr.sort((a, b) => a - b);
        let left = 0;
        let right = arr.length - 1;
        let maxSum = -1;

        while (left < right) {
            const sum = arr[left] + arr[right];

            if (sum < k) {
                maxSum = Math.max(maxSum, sum);
                left++;
            } else {
                right--;
            }
        }
        return maxSum;
    };

    // console.log(twoSumLessThanK([34, 23, 1, 24, 75, 33, 54, 8], 60));

    const reverseVowels = (str) => {
        // Convert string to char array manually
        let arr = [];
        for (let i = 0; i < str.length; i++) {
            arr[i] = str[i];
        }

        let vowels = {
            a: true, e: true, i: true, o: true, u: true,
            A: true, E: true, I: true, O: true, U: true,
        };

        let left = 0;
        let right = arr.length - 1;

        while (left < right) {
            debugger
            // Move left until vowel
            while (left < right && !vowels[arr[left]]) {
                left++;
            }

            // Move right until vowel
            while (left < right && !vowels[arr[right]]) {
                right--;
            }

            // Swap vowels
            let temp = arr[left];
            arr[left] = arr[right];
            arr[right] = temp;

            left++;
            right--;
        }

        // Convert array back to string manually
        let result = "";
        for (let i = 0; i < arr.length; i++) {
            result += arr[i];
        }

        return result;
    };

    // console.log(reverseVowels("hello"));     // holle
    // console.log(reverseVowels("leetcode"));  // leotcede


    const removeDuplicatesFromSorted = (arr) => {
        if (arr.length === 0) return []

        let result = []
        let slow = 0

        for (let fast = 1; fast < arr.length; fast++) {
            if (arr[slow] !== arr[fast]) {
                result.push(arr[slow])
                slow = fast
            }
        }
        result.push(arr[slow])

        return result
    }

    console.log(removeDuplicatesFromSorted([1, 1, 2, 2, 3, 4, 5, 5, 6]))





    return (
        <div>Arrays</div>
    )
}

export default Arrays