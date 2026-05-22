import React from "react";

const PracticeNew = () => {

    const twoSum = (arr, target) => {
        let left = 0;
        let right = arr.length - 1
        let sum = 0;

        while (left < right) {
            sum = arr[left] + arr[right];
            if (sum === target) {
                return [left, right]
            } else if (sum > target) {
                right--
            } else {
                left++
            }
        }

    }
    // console.log(twoSum([2,7,11,15],18))

    // function productExceptSelf(nums) {
    //     let totalProduct = 1;

    //     // Step 1: Find total product
    //     for (let num of nums) {
    //         totalProduct *= num;
    //     }
    //     debugger

    //     // Step 2: Build answer
    //     let result = [];

    //     for (let num of nums) {
    //         result.push(totalProduct / num);
    //     }

    //     return result;
    // }

    function productExceptSelf(nums) {
        let n = nums.length;

        let output = new Array(n).fill(1);

        // LEFT PRODUCTS
        let prefix = 1;

        for (let i = 0; i < n; i++) {
            debugger
            output[i] = prefix;
            prefix *= nums[i];
        }
        debugger
        // RIGHT PRODUCTS
        let suffix = 1;

        for (let i = n - 1; i >= 0; i--) {
            output[i] *= suffix;
            suffix *= nums[i];
        }

        return output;
    }

    // console.log(productExceptSelf([1, 2, 3, 4]))
    // const longestConsecutive = (arr) => {

    //     const hashMap = {};

    //     // store all numbers
    //     for (let i = 0; i < arr.length; i++) {
    //         hashMap[arr[i]] = true;
    //     }

    //     let maxCount = 0;

    //     for (let num of arr) {
    //         debugger

    //         // start only if previous number does not exist
    //         if (!hashMap[num - 1]) {

    //             let currentNum = num;
    //             let currentCount = 1;

    //             // expand sequence
    //             while (hashMap[currentNum + 1]) {
    //                 currentNum++;
    //                 currentCount++;
    //             }

    //             maxCount = Math.max(maxCount, currentCount);
    //         }
    //     }

    //     return maxCount;
    // }

    const longestConsecutive = (nums) => {

        const set = new Set(nums);

        let longest = 0;

        for (let num of set) {
            debugger

            // only start from beginning
            if (!set.has(num - 1)) {

                let current = num;
                let streak = 1;

                while (set.has(current + 1)) {
                    current++;
                    streak++;
                }

                longest = Math.max(longest, streak);
            }
        }

        return longest;
    };
    // console.log(longestConsecutive([100, 4, 200, 1, 3, 2]))

    const findMissingPositive = (arr) => {
        const set = new Set();
        for (let num of arr) {
            if (num > 0) {
                set.add(num);
            }
        }
        let smallest = 1;

        while (true) {
            debugger
            if (!set.has(smallest)) {
                return smallest;
            }
            smallest++;
        }

    }

    // console.log(findMissingPositive([3, 4, -1, 1]));

    const slidingWindowMax = (arr, k) => {

        let result = [];

        // loop until window can fit
        for (let i = 0; i <= arr.length - k; i++) {

            let max = arr[i];

            // check current window
            for (let j = i; j < i + k; j++) {

                if (arr[j] > max) {
                    max = arr[j];
                }
            }

            result.push(max);
        }

        return result;
    };

    // console.log(
    //     slidingWindowMax([1, 3, -1, -3, 5, 3, 6, 7], 3)
    // );

    const longestSubWithoutRepeating = (str) => {
        let hashMap = {}
        let start = 0;
        let maxLength = 0;

        for (let i = 0; i < str.length; i++) {
            hashMap[str[i]] = (hashMap[str[i]] || 0) + 1;
            if(hashMap[str[i]]){
                delete hashMap[str[start]]
                start++
            }
            maxLength = Math.max(i - start + 1)
        }

        return maxLength
    }

    console.log(longestSubWithoutRepeating("abcabcbb"))

    return <div>practice</div>
}

export default PracticeNew;