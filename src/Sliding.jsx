import React from 'react'

const Sliding = () => {


  const maxSum = (nums, k) => {
    let lSum = 0;
    let rSum = 0;
    let maxSum = 0;
    let rIndex = 0;
    for (let i = 0; i < k - 1; i++) {
      lSum = lSum + nums[i];
      maxSum = lSum;
      rIndex = nums.length - 1;
    }
    for (i = k - 1; i >= 0; i--) {
      lSum = lSum - nums[i];
      rSum = rSum + nums[rIndex];
      rIndex = rIndex - 1;
      maxSum = Math.max(maxSum, lSum + rSum);
    }
    return maxSum;
  };
  // console.log(maxSum([6, 2, 3, 4, 7, 2, 1, 7, 1], 4));

  const nonRepeatingSubstring = (str) => {
    let maxLength = 0; // To store the maximum length of the substring without repeating characters
    let start = 0; // Left pointer for the sliding window
    let charIndexMap = {}; // Hashmap to store the last index of each character

    for (let end = 0; end < str.length; end++) {
      const currentChar = str[end];
      // If the character is found in the hashmap and is within the current window
      if (
        charIndexMap[currentChar] !== undefined &&
        charIndexMap[currentChar] >= start
      ) {
        // Move the start pointer to the right of the last occurrence of the current character
        start = charIndexMap[currentChar] + 1;
      }

      // Update the hashmap with the current character's latest index
      charIndexMap[currentChar] = end;
      console.log(start);
      // Calculate the max length of the substring found so far
      maxLength = Math.max(maxLength, end - start + 1);
    }

    return maxLength;
  };

  // console.log(nonRepeatingSubstring("cadbzabcd")); // Output: 5

  const mostZeroesSubArray = (arr, k) => {
    let start = 0; // Initialize start pointer
    let maxLength = 0; // To store the maximum length of the subarray with at most k zeroes
    let zeroes = 0; // Count of zeroes in the current window

    for (let end = 0; end < arr.length; end++) {
      // Expand the window by including arr[end]
      if (arr[end] === 0) {
        zeroes++;
      }

      // Shrink the window from the start if zeroes count exceeds k
      while (zeroes > k) {
        if (arr[start] === 0) {
          zeroes--;
        }
        start++;
      }

      // Update maxLength to the current window size if it's larger
      maxLength = Math.max(maxLength, end - start + 1);
    }

    return maxLength;
  };

  // console.log(mostZeroesSubArray([1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], 2));

  const subStringAtMostK = (str, k) => {
    let maxLength = 0;

    for (let start = 0; start < str.length; start++) {
      let charIndexMap = {};
      for (let i = start; i < str.length; i++) {
        // Increment character count in the map
        charIndexMap[str[i]] = (charIndexMap[str[i]] || 0) + 1;

        // Check if we have more than `k` distinct characters
        if (Object.keys(charIndexMap).length > k) {
          break; // Break the inner loop if there are more than `k` distinct characters
        }

        // Update the maximum length found so far
        maxLength = Math.max(maxLength, i - start + 1);
      }
    }

    return maxLength;
  };

  console.log(subStringAtMostK("aaabbccd", 2));

  const subMostSubK = (str, k) => {
    let start = 0;
    let maxLength = 0;
    let charIndexMap = {};

    for (let end = 0; end < str.length; end++) {
      // Add the current character to the map
      charIndexMap[str[end]] = (charIndexMap[str[end]] || 0) + 1;

      // If the number of distinct characters exceeds `k`
      while (Object.keys(charIndexMap).length > k) {
        // Remove the character at the `start` position
        charIndexMap[str[start]]--;

        // If the count of that character becomes 0, remove it from the map
        if (charIndexMap[str[start]] === 0) {
          delete charIndexMap[str[start]];
        }

        // Move the start pointer to the right
        start++;
      }

      // Update the maximum length of the valid window
      maxLength = Math.max(maxLength, end - start + 1);
    }

    return maxLength;
  };

  // console.log(subMostSubK("aaabbccd", 2)); // Output: 5 ("aaabb")

  const threeCharaCount = (str) => {
    let charIndexMap = {};

    let count = 0;
    for (let i = 0; i < str.length; i++) {
      charIndexMap = {};
      for (let j = i; j < str.length; j++) {
        charIndexMap[str[j]] = (charIndexMap[str[j]] || null) + 1;
        if (Object.keys(charIndexMap).length == 3) {
          count++;
        }
      }
    }
    return count;
  };
  // console.log(threeCharaCount("bbacba"));

  const threeCharaCountSliding = (str) => {
    let charCountMap = {};
    let left = 0;
    2;
    let count = 0;

    for (let right = 0; right < str.length; right++) {
      const rightChar = str[right];
      charCountMap[rightChar] = (charCountMap[rightChar] || 0) + 1;

      // Shrink the window until there are exactly three distinct characters
      while (Object.keys(charCountMap).length > 3) {
        const leftChar = str[left];
        charCountMap[leftChar]--;
        if (charCountMap[leftChar] === 0) {
          delete charCountMap[leftChar];
        }
        left++;
      }

      // Count valid substrings with exactly three distinct characters
      if (Object.keys(charCountMap).length === 3) {
        count += right - left;
      }
    }

    return count;
  };
  // console.log(threeCharaCountSliding("bbacba"));

  const countFruitsBaskets = (arr) => {
    let ans = 0;

    for (let i = 0; i < arr.length; i++) {
      let charCountMap = {};
      let count = 0;
      for (let j = i; j < arr.length; j++) {
        charCountMap[arr[j]] = (charCountMap[arr[j]] || 0) + 1;
        if (Object.keys(charCountMap).length <= 2) {
          count++;
          if (count > ans) {
            ans = count;
          }
        } else {
          break;
        }
      }
    }
    return ans;
  };
  // console.log(countFruitsBaskets([3, 3, 3, 1, 2, 1, 1, 2, 3, 3, 4]));

  const countFruitsBasketsSliding = (arr) => {
    let start = 0;
    let maxLength = 0;
    let charIndexMap = {};

    for (let end = 0; end < arr.length; end++) {
      charIndexMap[arr[end]] = (charIndexMap[arr[end]] || 0) + 1;
      while (Object.keys(charIndexMap).length > 2) {
        charIndexMap[arr[start]]--;
        if (charIndexMap[arr[start]] === 0) {
          delete charIndexMap[arr[start]];
        }
        start++;
      }
      maxLength = Math.max(maxLength, end - start + 1);
    }
    return maxLength;
  };

  // console.log(
  //   countFruitsBasketsSliding([3, 3, 3, 1, 1,1,1,1,1,3,3,3, 2,6, 1, 1, 2, 3, 3, 4]),
  // );

  const allThreeChar = (str) => {
    let totalSubstrings = 0;

    // Loop through each character in the string
    for (let i = 0; i < str.length; i++) {
      let charCountMap = {}; // Keep track of the characters in the current substring

      // Loop through the rest of the string starting from the current character
      for (let j = i; j < str.length; j++) {
        // Count the frequency of each character
        charCountMap[str[j]] = (charCountMap[str[j]] || 0) + 1;

        // If the map contains more than 3 distinct characters, break out of the loop
        if (Object.keys(charCountMap).length > 3) {
          break;
        }

        // If there are exactly 3 distinct characters, count this substring
        if (Object.keys(charCountMap).length === 3) {
          totalSubstrings++;
        }
      }
    }

    return totalSubstrings;
  };

  // console.log(allThreeChar("bbacba")); // Expected output

  const countSubstringsWithABC = (str) => {
    let totalSubstrings = 0;
    let charPositions = { a: -1, b: -1, c: -1 };

    for (let i = 0; i < str.length; i++) {
      // Update the position of the current character if it is 'a', 'b', or 'c'
      if (str[i] === "a" || str[i] === "b" || str[i] === "c") {
        charPositions[str[i]] = i;
      }

      // Check if all characters ('a', 'b', 'c') have been seen
      let minIndex = str.length; // Initialize to a value greater than any index in the string
      let allSeen = true;

      for (let char of "abc") {
        if (charPositions[char] === -1) {
          allSeen = false;
          break;
        }
        minIndex = Math.min(minIndex, charPositions[char]);
      }

      // If all characters are seen, count substrings
      if (allSeen) {
        totalSubstrings += minIndex + 1;
      }
    }

    return totalSubstrings;
  };

  // console.log(countSubstringsWithABC("bbacba")); // Expected output: 9

  // const mostRepeatingAtmostK = (str) => {
  //   for (let i = 0; i < str.length; i++) {
  //     for (let j = 0; j < str.length; j++) {

  //     }
  //   }
  // };
  // console.log(mostRepeatingAtmostK("AABABBA"));

  // const sumtoK = (arr,k) => {
  //   let count = 0;
  //   for (let i = 0; i < arr.length; i++) {
  //     let sum=0;
  //     for(let j=i;j<arr.length;j++){
  //       sum+=arr[j]
  //       if(sum == k){
  //         count++;
  //       }
  //     }
  //   }
  //   return count;
  // };
  // console.log(sumtoK([1, 0, 1,0,1],2));

  const countSubarraysWithSumK = (arr, k) => {
    let start = 0;
    let sum = 0;
    let count = 0;

    for (let end = 0; end < arr.length; end++) {
      sum += arr[end];

      // If the sum exceeds `k`, shrink the window from the start
      while (sum > k && start <= end) {
        sum -= arr[start];
        start++;
      }

      // If the sum equals `k`, increment the count
      if (sum === k) {
        count++;
      }
    }

    return count;
  };

  // console.log(countSubarraysWithSumK([1, 0, 1, 0, 1], 2));  // Output: 4

  const countUniqueSubArrays = (arr) => {
    let count = 0;

    // Iterate through each possible start point of the subarray
    for (let i = 0; i < arr.length; i++) {
      let charCountMap = {}; // Reset map for each new subarray starting point
      // Iterate through each possible end point of the subarray starting from i
      for (let j = i; j < arr.length; j++) {
        charCountMap[arr[j]] = (charCountMap[arr[j]] || 0) + 1;

        // Check if the number of unique elements is exactly 3
        if (Object.keys(charCountMap).length === 3) {
          count++;
        }

        // Stop if the number of unique elements exceeds 3
        if (Object.keys(charCountMap).length > 3) {
          break;
        }
      }
    }
    return count;
  };

  // console.log(countUniqueSubArrays([1, 2, 1, 3, 4])); // Output: 4

  const countUniqueSubArrSliding = (arr) => {
    let count = 0;
    let charCountMap = {};
    let left = 0; // Sliding window's left boundary

    for (let right = 0; right < arr.length; right++) {
      // Add current element to the map (right boundary element)
      charCountMap[arr[right]] = (charCountMap[arr[right]] || 0) + 1;
      // Shrink the window from the left if the number of unique elements exceeds 3
      while (Object.keys(charCountMap).length > 3) {
        charCountMap[arr[left]]--;
        if (charCountMap[arr[left]] === 0) {
          delete charCountMap[arr[left]];
        }
        left++;
      }

      // If the number of unique elements is exactly 3, count the subarray
      if (Object.keys(charCountMap).length === 3) {
        count += right - left + 1; // Add all subarrays ending at `right` and starting between `left` and `right`
      }
    }

    return count;
  };
  // console.log(countUniqueSubArrSliding([1, 2, 1, 3, 4])); // Output: 4

  const maxSubArraySum = (arr, k) => {
    let left = 0;
    let maxSum = 0;
    let windowSum = 0;

    // Loop through the array with the right pointer
    for (let right = 0; right < arr.length; right++) {
      // Add the current element to the window sum
      windowSum += arr[right];

      // When we reach a window of size `k`
      if (right - left + 1 === k) {
        // Update maxSum if the current window sum is larger
        maxSum = Math.max(maxSum, windowSum);

        // Slide the window by subtracting the element at the left
        windowSum -= arr[left];
        // Move the left pointer to the right
        left++;
      }
    }

    return maxSum;
  };

  // console.log(maxSubArraySum([2, 1, 5, 1, 3, 20], 3));  // Output: 13

  const smallSum = (arr, k) => {
    let left = 0;
    let sum = 0;
    let minLength = arr.length + 1; // Set minLength to one greater than the array length

    for (let right = 0; right < arr.length; right++) {
      sum += arr[right]; // Add the current element to the sum

      // Shrink the window as long as the sum is greater than or equal to k
      while (sum >= k) {
        minLength = Math.min(minLength, right - left + 1); // Update minLength
        sum -= arr[left]; // Subtract the element at the left pointer
        left++; // Move the left pointer
      }
    }

    // If minLength was updated, return it; otherwise, return 0 (no valid subarray)
    return minLength <= arr.length ? minLength : 0;
  };

  // console.log(smallSum([2, 1, 5, 2, 3, 2], 7)); // Output: 2

  const subWithKDistinct = (str, k) => {
    let start = 0;
    let maxLength = 0;
    let charIndexMap = {};

    for (let end = 0; end < str.length; end++) {
      charIndexMap[str[end]] = (charIndexMap[str[end]] || 0) + 1;

      if (Object.keys(charIndexMap)?.length > k) {
        charIndexMap[str[start]]--;

        if (charIndexMap[str[start]] === 0) {
          delete charIndexMap[str[start]];
        }
        start++;
      }
      maxLength = Math.max(maxLength, end - start + 1);
    }
    return maxLength;
  };
  // console.log(subWithKDistinct("araaci",2));

  const vowelString = (str, k) => {
    let count = 1;
    let ans = 0;
    let tempRes = "";
    let res = "";

    for (let end = 0; end < str.length; end++) {
      if (
        str[end] == "a" ||
        str[end] == "e" ||
        str[end] == "i" ||
        str[end] == "o" ||
        str[end] == "u"
      ) {
        count++;
        tempRes += str[end];
        if (count > ans && count <= k) {
          ans = count;
          res = tempRes;
        }
      } else {
        count = 0;
        tempRes = "";
      }
    }
    return { res };
  };
  // console.log(vowelString("abciiideieiouf", 6));

  // const maxSumSubArr = (arr, k) => {
  //   let ans = 0;
  //   let sum = 0;

  //   for (let i = 0; i < arr.length; i++) {
  //     let count = 1;
  //     for (let j = i; j < arr.length; j++) {
  //       if (count <= k && sum <= k) {
  //         sum += arr[j];
  //         if (ans < count) {
  //           ans = count;
  //         }
  //       }
  //       count++;
  //     }
  //   }
  //   return ans;
  // };
  // console.log(maxSumSubArr([2, 1, 5, 1, 3, 2, 3], 3));

  const maxSumSubArrSliding = (arr, k) => {
    let maxSum = 0,
      sum = 0,
      start = 0;

    for (let end = 0; end < arr.length; end++) {
      sum += arr[end]; // Add the next element to the window

      // If we've hit the window size, calculate the sum
      if (end >= k - 1) {
        maxSum = Math.max(maxSum, sum); // Update max sum
        sum -= arr[start]; // Subtract the element going out of the window
        start++; // Slide the window forward
      }
    }

    return maxSum;
  };

  // console.log(maxSumSubArrSliding([2, 1, 5, 1, 3, 2, 3], 3)); // Output: 9

  const noRepeatingStrings = (str) => {
    let charIndexMap = {};
    let start = 0;
    let ans = 0;

    for (let end = 0; end < str.length; end++) {
      let currentChar = str[end];

      // If the character is already in the map and within the current window, move the start pointer
      if (
        charIndexMap[currentChar] !== undefined &&
        charIndexMap[currentChar] >= start
      ) {
        start = charIndexMap[currentChar] + 1;
      }

      // Update the character's index in the map
      charIndexMap[currentChar] = end;

      // Calculate the current window size and update the maximum answer
      ans = Math.max(ans, end - start + 1);
    }

    return ans;
  };

  // console.log(noRepeatingStrings("abcabcbb")); // Output: 3 (The substring is "abc")

  const smallestSumSubArray = (arr, k) => {
    let resLength = arr.length + 1; // Initialize with a large value

    for (let i = 0; i < arr.length; i++) {
      let sum = 0;
      let count = 0;

      for (let j = i; j < arr.length; j++) {
        sum += arr[j];
        count++;

        if (sum > k) {
          if (count < resLength) {
            resLength = count;
          }
          break; // No need to continue once sum exceeds k
        }
      }
    }

    return resLength === arr.length + 1 ? 0 : resLength; // Return 0 if no valid subarray found
  };

  // console.log(smallestSumSubArray([2, 1, 5, 2, 3, 2],10));

  const smallestSubArraySliding = (arr, k) => {
    let start = 0;
    let sum = 0;
    let minLength = arr.length + 1;

    for (let end = 0; end < arr.length; end++) {
      sum += arr[end];

      while (sum >= k) {
        minLength = Math.min(minLength, end - start + 1);
        sum -= arr[start];
        start++;
      }
    }
    return minLength;
  };
  // console.log(smallestSubArraySliding([2, 1, 5, 2, 3, 2], 7));

  const distinctCharAtMostK = (str, k) => {
    let charIndexMap = {};
    let start = 0;
    let length = 0;

    for (let end = 0; end < str.length; end++) {
      let currentChar = str[end];
      charIndexMap[currentChar] = (charIndexMap[currentChar] || 0) + 1;

      // While we have more than k distinct characters, shrink the window
      while (Object.keys(charIndexMap).length > k) {
        charIndexMap[str[start]]--; // Reduce count of the start character
        if (charIndexMap[str[start]] === 0) {
          delete charIndexMap[str[start]]; // Remove it if count is zero
        }
        start++; // Move the start pointer to the right
      }

      length = Math.max(length, end - start + 1); // Update max length
    }

    return length;
  };

  // console.log(distinctCharAtMostK("araaccccci", 2)); // Output should be the length of the longest substring

  const findPairSum = (arr, k) => {
    let res = [];
    for (let i = 0; i < arr.length; i++) {
      let sum = 0;
      let temp = [];
      for (let j = i; j < arr.length; j++) {
        sum += arr[j];
        if (sum == k) {
          temp.push(j - 1, j);
          // console.log(sum,res)
          res.push(temp);
        }
      }
    }
    return res;
  };
  // console.log(findPairSum([2, 7, 11, 15], 18));

  const findPairSliding = (arr, k) => {
    let start = 0;
    let sum = 0;
    let count = 1;
    let result = [];

    for (let end = 0; end < arr.length; end++) {
      sum += arr[end];
      if (count >= 2) {
        if (sum == k) {
          result.push(start, end);
        }
        sum -= arr[start];
        start++;
      }
      count++;
    }
    return result;
  };
  // console.log(findPairSliding([2, 7, 11, 15],18));

  const minimumWindowString = (s1, s2) => {
    if (s2.length > s1.length) return "";

    // Create a map to count characters in s2
    let s2Count = {};
    for (let char of s2) {
      s2Count[char] = (s2Count[char] || 0) + 1;
    }

    let required = Object.keys(s2Count).length;
    let left = 0;
    let right = 0;
    let formed = 0;
    let windowCounts = {};
    let minLength = Infinity;
    let minWindow = "";

    while (right < s1.length) {
      // Add current character to windowCounts
      let char = s1[right];
      windowCounts[char] = (windowCounts[char] || 0) + 1;

      // If the current character's count matches s2's count, we have one more "formed" character
      if (s2Count[char] && windowCounts[char] === s2Count[char]) {
        formed++;
      }

      // Try to shrink the window from the left
      while (left <= right && formed === required) {
        char = s1[left];

        // Update minimum window if it's smaller
        if ((right - left + 1) < minLength) {
          minLength = right - left + 1;
          minWindow = s1.substring(left, right + 1);
        }

        // Remove the leftmost character and adjust windowCounts
        windowCounts[char]--;
        if (s2Count[char] && windowCounts[char] < s2Count[char]) {
          formed--;
        }

        // Move the left pointer to shrink the window
        left++;
      }

      // Expand the window by moving the right pointer
      right++;
    }

    return minWindow;
  };

  // console.log(minimumWindowString("ADOBECODEBANC", "ABC"));  // Output: "BANC"


  const sumLessThenK = (arr, k) => {
    let ans = 0;

    for (let i = 0; i < arr.length; i++) {
      let count = 0;
      let sum = 0;
      for (let j = i; j < arr.length; j++) {
        sum += arr[j]
        if (sum <= 7) {
          count++;
        }
        if (count > ans) {
          ans = count;
        }
      }
    }
    return ans;
  }

  // console.log(sumLessThenK([1, 2, 3, 4, 5], 7))

  const sumLessThanKSliding = (arr, k) => {
    let start = 0;
    let sum = 0;
    let maxLength = 0;

    for (let end = 0; end < arr.length; end++) {
      sum += arr[end]
      while (sum > k) {
        sum -= arr[start];
        start++
      }
      maxLength = Math.max(maxLength, end - start + 1)
    }
    return maxLength;
  }
  // console.log(sumLessThanKSliding([1, 2, 3, 4, 5], 7))

  const maxConsecutiveOnes = (arr) => {
    let ans = 0;

    for (let i = 0; i < arr.length; i++) {
      let count = 0
      for (let j = i; j < arr.length; j++) {
        if (arr[j] === 1) {
          count++;
        } else {
          break;
        }
        if (count > ans) {
          ans = count;
        }
      }
    }
    return ans;
  }
  // console.log(maxConsecutiveOnes([1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1]))

  const maxConsecutiveOnesSliding = (arr) => {
    let count = 0;
    let ans = 0;

    for (let end = 0; end < arr.length; end++) {
      if (arr[end] > 0) {
        count++;
        if (count > ans) {
          ans = count
        }
      } else {
        count = 0;
      }
    }
    return count;
  }
  // console.log(maxConsecutiveOnesSliding([1, 1, 0, 1, 1, 1]))

  const productLessThanKSliding = (arr, k) => {
    let start = 0;
    let product = 1;
    let count = 0;  // To count the total number of subarrays

    for (let end = 0; end < arr.length; end++) {
      product *= arr[end];

      // Shrink the window until the product is less than k
      while (product >= k) {
        product /= arr[start];
        start++;
      }

      // Count the number of subarrays ending at index 'end'
      count += end - start + 1;
    }

    return count;
  }

  // console.log(productLessThanKSliding([10, 5, 2, 6], 100));  // Output: 8

  const maxAvgSumToK = (arr, k) => {
    let ans = 1;

    for (let i = 0; i < arr.length; i++) {
      let sum = 0;
      for (let j = i; j < i + k; j++) { // Limit subarray length to `k`
        sum += arr[j];
      }

      let avg = sum / k; // Calculate average of the subarray
      if (avg > ans) {
        ans = avg;
      }
    }
    return ans;
  }
  // console.log(maxAvgSumToK([1, 12, -5, -6, 50, 3], 4))

  const findDuplicates = (arr) => {
    let uniqueArr = [];

    for (let i = 0; i < arr.length; i++) {
      let isDuplicate = false;
      for (let j = 0; j < arr.length; j++) {
        if (arr[i] === uniqueArr[j]) {
          isDuplicate = true;
          break;
        }
      }
      if (!isDuplicate) {
        uniqueArr.push(arr[i]);
      }
    }
    return uniqueArr;
  }

  // console.log(findDuplicates([1, 2, 3, 4, 5, 5, 6, 7, 8, 9, 9]))

  const maxAvgSumTokSliding = (arr, k) => {
    let start = 0;
    let sum = 0;
    let maxAvg = -Infinity;

    for (let end = 0; end < arr.length; end++) {
      sum += arr[end];

      // Once we hit the size of k, we can start calculating averages
      if (end >= k - 1) {
        const avg = sum / k; // Calculate average
        maxAvg = Math.max(maxAvg, avg); // Update max average
        sum -= arr[start]; // Subtract the element going out of the window
        start++; // Move the start of the window forward
      }
    }
    return maxAvg; // Return the maximum average found
  };

  // console.log(maxAvgSumTokSliding([1, 12, -5, -6, 50, 3], 4))

  const flipOne = (arr) => {
    let maxLength = 0;

    for (let i = 0; i < arr.length; i++) {
      let count = 0;
      let zeroCount = 0;
      for (let j = i; j < arr.length; j++) {
        if (arr[j] === 0) zeroCount++;

        if (arr[j] === 0 && zeroCount === 0) {
          count++
          zeroCount++;
        }

        if (arr[j] === 1) {
          count++
        }

        if (count > maxLength) {
          maxLength = count
        }
      }
    }
    return maxLength;
  }

  // console.log(flipOne([1, 0, 1, 0, 1, 0]))

  const flipOneSliding = (arr) => {
    let start = 0;
    let maxLength = 0;
    let zeroCount = 0;

    for (let end = 0; end < arr.length; end++) {
      if (arr[end] === 0) zeroCount++;

      while (zeroCount > 1) {
        if (arr[start] === 0) {
          zeroCount--;
        }
        start++;
      }

      maxLength = Math.max(maxLength, end - start + 1);

    }
  }

  // console.log(flipOneSliding([1, 0, 1, 0, 1, 0]))

  function maxSumTwoNoOverlap(arr, L, M) {
    let maxSum = 0;

    // Loop through the array to find subarrays of length L
    for (let i = 0; i <= arr.length - L; i++) {
      let LSum = 0;

      // Calculate the sum of subarray of length L starting from index i
      for (let l = 0; l < L; l++) {
        LSum += arr[i + l];
      }

      // After selecting subarray L, find all possible subarrays of length M that don't overlap
      // Case 1: M subarray comes before L subarray
      for (let j = 0; j <= i - M; j++) {
        let MSum = 0;
        for (let m = 0; m < M; m++) {
          MSum += arr[j + m];
        }
        maxSum = Math.max(maxSum, LSum + MSum);
      }

      // Case 2: M subarray comes after L subarray
      for (let j = i + L; j <= arr.length - M; j++) {
        let MSum = 0;
        for (let m = 0; m < M; m++) {
          MSum += arr[j + m];
        }
        maxSum = Math.max(maxSum, LSum + MSum);
      }
    }

    return maxSum;
  }

  // const arr = [3, 8, 1, 3, 2, 1, 8, 9, 0];
  // const L = 3;
  // const M = 2;
  // console.log(maxSumTwoNoOverlap(arr, L, M));  

  function maxSumTwoNoOverlapSliding(arr, L, M) {
    // Helper function to calculate the maximum sum of two non-overlapping subarrays
    function maxSum(L, M) {
      let maxL = 0, maxSum = 0;
      let sumL = 0, sumM = 0;

      // Calculate max sum for the L-length subarray before M-length subarray
      for (let i = 0; i < arr.length; i++) {
        // Calculate sum of L-length window
        if (i >= L) sumL -= arr[i - L];
        sumL += arr[i];

        // Start calculating sum of M-length subarray after the L subarray
        if (i >= L + M - 1) {
          if (i >= L + M) sumM -= arr[i - M];
          sumM += arr[i];

          // Update maxL and maxSum
          maxL = Math.max(maxL, sumL);
          maxSum = Math.max(maxSum, maxL + sumM);
        }
      }
      return maxSum;
    }

    // Two possibilities: L subarray before M, or M subarray before L
    return Math.max(maxSum(L, M), maxSum(M, L));
  }

  const arr = [3, 8, 1, 3, 2, 1, 8, 9, 0];
  const L = 3;
  const M = 2;
  // console.log(maxSumTwoNoOverlapSliding(arr, L, M)); // Output: 29

  function longestSubarrayWithKDistinct(arr, k) {
    let start = 0;
    let maxLength = 0;
    let freqObj = {};

    for (let end = 0; end < arr.length; end++) {
      let endElement = arr[end];

      // Add the current element to the frequency object
      freqObj[endElement] = (freqObj[endElement] || 0) + 1;

      // Shrink the window if there are more than K distinct elements
      while (Object.keys(freqObj).length > k) {
        let startElement = arr[start];
        freqObj[startElement]--;

        // If the count of an element becomes 0, remove it from the object
        if (freqObj[startElement] === 0) {
          delete freqObj[startElement];
        }
        start++; // Move the start pointer to shrink the window
      }

      // Update the maximum length of the subarray with at most K distinct elements
      maxLength = Math.max(maxLength, end - start + 1);
    }

    return maxLength;
  }

  // console.log(longestSubarrayWithKDistinct([1, 2, 1, 2, 3], 2)); // Output: 4

  const checkSubArraySumZero = (arr) => {

    for (let i = 0; i < arr.length; i++) {
      let sum = 0;
      for (let j = i; j < arr.length; j++) {
        sum += arr[j]
        if (sum === 0) {
          return true
        }
      }
    }
    return false;
  }
  // console.log(checkSubArraySumZero([4, 2,-6, -93, 1, 6]))

  const checkSubArraySumZeroSliding = (arr) => {
    let sum = 0;
    let sumObj = {};  // Object to track cumulative sums
    sumObj[0] = true; // To handle the case where a subarray starting from index 0 has sum 0

    for (let i = 0; i < arr.length; i++) {
      sum += arr[i];

      // If the cumulative sum has been seen before, it means there's a subarray that sums to 0
      console.log(sum, sumObj[sum], sumObj)
      if (sumObj[sum]) {
        return true;
      }

      // Store the cumulative sum in the object
      sumObj[sum] = true;
    }

    return false; // No subarray with sum 0 found
  }

  // console.log(checkSubArraySumZeroSliding([4, 2, -6, -93, 1, 6])); // Output: true

  const longestMountain = (arr) => {
    let maxLength = 0;

    for (let i = 1; i < arr.length - 1; i++) {
      // Check if arr[i] is a peak (i.e., it's greater than both its neighbors)
      if (arr[i - 1] < arr[i] && arr[i] > arr[i + 1]) {
        let left = i - 1;
        let right = i + 1;

        // Expand leftwards while the numbers are increasing
        while (left > 0 && arr[left - 1] < arr[left]) {
          left--;
        }

        // Expand rightwards while the numbers are decreasing
        while (right < arr.length - 1 && arr[right + 1] < arr[right]) {
          right++;
        }

        // Calculate the length of the mountain
        let currentLength = right - left + 1;
        maxLength = Math.max(maxLength, currentLength);

        // Move i to the end of the current mountain to avoid re-checking the same elements
        i = right;
      } else {
        i++; // Not a peak, move to the next element
      }
    }

    return maxLength >= 3 ? maxLength : 0; // Return 0 if no valid mountain was found
  };

  // console.log(longestMountain([2, 1, 4, 7, 3, 2, 5]))

  const longestPalidromicSubString = (arr) => {
    let start = 0
    let end = arr.length - 1;

  }
  // console.log(longestPalidromicSubString("babad"))


  const checkTwoArr = (nums1, nums2) => {
    let maxLen = 0;
    debugger
    // Iterate over all possible starting points of subarrays in nums1
    for (let i = 0; i < nums1.length; i++) {
      // Iterate over all possible starting points of subarrays in nums2
      for (let j = 0; j < nums2.length; j++) {
        let length = 0;

        // Extend subarrays while the elements match
        while (i + length < nums1.length && j + length < nums2.length && nums1[i + length] === nums2[j + length]) {
          length++;
          maxLen = Math.max(maxLen, length); // Update maximum length
        }
      }
    }

    return maxLen;
  }

  // console.log(checkTwoArr([1, 2, 3, 2, 1], [3, 2, 1, 4, 7]))

  var minWindow = function (s, t) {
    if (t.length === 0 || s.length === 0) return "";

    // frequency map for t
    let tMap = {};
    for (let i = 0; i < t.length; i++) {
      let ch = t[i];
      if (tMap[ch] === undefined) {
        tMap[ch] = 1;
      } else {
        tMap[ch]++;
      }
    }

    // console.log(tMap)

    let left = 0;
    let need = t.length; // total characters still required
    let minLen = s.length + 1;
    let startIdx = 0;

    for (let right = 0; right < s.length; right++) {
      debugger
      let ch = s[right];
      if (tMap[ch] !== undefined) {
        if (tMap[ch] > 0) {
          need--; // satisfied one requirement
        }
        tMap[ch]--; // reduce its count (can go negative)
      }

      // shrink window while we have a valid substring
      while (need === 0) {
        debugger
        let windowLen = right - left + 1;
        if (windowLen < minLen) {
          minLen = windowLen;
          startIdx = left;
        }

        let leftChar = s[left];
        if (tMap[leftChar] !== undefined) {
          tMap[leftChar]++;
          if (tMap[leftChar] > 0) {
            need++; // now we're missing one char
          }
        }
        left++;
      }
    }

    if (minLen === s.length + 1) {
      return "";
    }

    // build the result manually (no substring)
    let result = "";
    for (let i = startIdx; i < startIdx + minLen; i++) {
      result += s[i];
    }
    return result;
  };

  // console.log(minWindow("ADOBECODEBANC", "ABC"))

  var findAnagrams = function (s, p) {
    let pMap = {};
    let sMap = {};
    let result = [];
    let pLen = p.length;

    for (let i = 0; i < pLen; i++) {
      let ch = p[i];
      pMap[ch] = (pMap[ch] || 0) + 1;
    }

    let left = 0;
    for (let right = 0; right < s.length; right++) {
      debugger
      let ch = s[right];
      sMap[ch] = (sMap[ch] || 0) + 1;

      // shrink window if it grows bigger than p
      if (right - left + 1 > pLen) {
        let leftChar = s[left];
        sMap[leftChar]--;
        if (sMap[leftChar] === 0) {
          delete sMap[leftChar];
        }
        left++;
      }

      // if window size == p length, check for anagram
      if (right - left + 1 === pLen) {
        let isAnagram = true;
        for (let key in pMap) {
          if (sMap[key] !== pMap[key]) {
            isAnagram = false;
            break;
          }
        }
        if (isAnagram) {
          result.push(left);
        }
      }
    }

    return result;
  };

  // console.log(findAnagrams("cbaebabacd", "abc"))

  var checkInclusion = function (s1, s2) {
    let start = 0;
    let s1Map = {};
    let s2Map = {};

    for (let i = 0; i < s1.length; i++) {
      s1Map[s1[i]] = (s1Map[s1[i]] || 0) + 1;
    }

    for (let end = 0; end < s2.length; end++) {
      s2Map[[s2[end]]] = (s2Map[s2[end]] || 0) + 1;

      if (end - start + 1 > s1.length) {
        let leftChar = s2[start];
        s2Map[leftChar]--
        if (s2Map[leftChar] === 0) {
          delete s2Map[leftChar]
        }
        start++;
      }

      if (end - start + 1 === s1.length) {
        debugger
        let isFound = true
        for (let key in s1Map) {
          if (s2Map[key] !== s1Map[key]) {
            isFound = false;
            break;
          }
        }
        if (isFound) {
          return true;
        }
      }
    }

    return false;

  };

  // console.log(checkInclusion("ab", "eidbaooo"));

  var findSubstring = function (s, words) {
    if (words.length === 0) return [];

    let wordLen = words[0].length;
    let totalLen = wordLen * words.length;
    let wordsMap = {};
    let result = [];

    for (let w of words) {
      wordsMap[w] = (wordsMap[w] || 0) + 1;
    }

    for (let i = 0; i <= s.length - totalLen; i++) {
      let seen = {};
      let j = 0;

      while (j < words.length) {
        let word = "";
        for (let k = 0; k < wordLen; k++) {
          word += s[i + j * wordLen + k];
        }

        debugger

        if (!wordsMap[word]) break;

        seen[word] = (seen[word] || 0) + 1;

        if (seen[word] > wordsMap[word]) break;

        j++;
      }

      if (j === words.length) result.push(i);
    }

    return result;
  };

  // console.log(findSubstring("barfoothefoobarman", ["foo", "bar"]));

  var maxSlidingWindow = function (nums, k) {
    let start = 0;
    let index = 0;
    let count = 0;
    let result = [];

    for (let end = 0; end < nums.length; end++) {
      let greater = nums[end];
      // debugger
      while (index < k) {
        if (nums[index + end] > greater) {
          greater = nums[index + end]
        }
        index++;
      }
      result.push(greater)
      if (greater === nums[nums.length - 1]) {
        console.log(nums[end + index], nums[nums.length - 1], 'sad')
        break;
      };
      index = 0
    }
    console.log(result)
  };

  // console.log(maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3));

  var maxSlidingWindow = function (nums, k) {
    let start = 0;
    let result = [];
    let deque = [];

    for (let end = 0; end < nums.length; end++) {
      debugger
      // remove smaller numbers from back
      while (deque.length > 0 && nums[deque[deque.length - 1]] <= nums[end]) {
        deque.pop();
      }

      // add current index
      deque.push(end);

      // remove front if it's out of this window
      if (deque[0] < start) {
        deque.shift();
      }

      // when window size reached k
      if (end - start + 1 === k) {
        result.push(nums[deque[0]]); // max element
        start++; // slide window
      }
    }

    return result;
  };

  // console.log(maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3));

  var subarraySum = function (nums, k) {
    let prefixSum = 0;
    let count = 0;
    let map = { 0: 1 };

    for (let i = 0; i < nums.length; i++) {
      prefixSum += nums[i];
      debugger
      // Check if (prefixSum - k) seen before
      if (map[prefixSum - k] !== undefined) {
        count += map[prefixSum - k];
      }

      // Store current prefixSum in map
      if (map[prefixSum] === undefined) {
        map[prefixSum] = 0;
      }
      map[prefixSum]++;
    }

    return count;
  };

  // console.log(subarraySum([1, 2, 3], 3));

  var findMaxLength = function (nums) {
    // Step 1: replace 0 with -1
    for (let i = 0; i < nums.length; i++) {
      if (nums[i] === 0) {
        nums[i] = -1;
      }
    }

    let prefixSum = 0;
    let obj = {};
    obj[0] = -1; // prefixSum 0 को index -1 पर मान लो
    let maxLen = 0;

    for (let i = 0; i < nums.length; i++) {
      debugger
      prefixSum += nums[i];

      if (obj[prefixSum] !== undefined) {
        // पहले भी देखा है → subarray sum = 0
        maxLen = Math.max(maxLen, i - obj[prefixSum]);
      } else {
        // पहली बार दिखा तो index store कर लो
        obj[prefixSum] = i;
      }
    }

    return maxLen;
  };

  // console.log(findMaxLength([0,1,1,1,1,1,0,0,0]));

  var longestWPI = function (hours) {
    // Step 1: Convert hours to +1/-1
    for (let i = 0; i < hours.length; i++) {
      hours[i] = hours[i] > 8 ? 1 : -1;
    }

    let prefixSum = 0;
    let maxLen = 0;
    let seen = {};

    for (let i = 0; i < hours.length; i++) {
      prefixSum += hours[i];
      debugger
      // If prefixSum > 0, interval from start is well-performing
      if (prefixSum > 0) {
        maxLen = i + 1;
      } else {
        // Store first occurrence of prefixSum
        if (seen[prefixSum] === undefined) {
          seen[prefixSum] = i;
        }
        // Check if prefixSum - 1 exists
        if (seen[prefixSum - 1] !== undefined) {
          maxLen = Math.max(maxLen, i - seen[prefixSum - 1]);
        }
      }
    }

    return maxLen;
  };
  // console.log(longestWPI([9, 9, 6, 0, 6, 6, 9]));

  var maxSubArray = function (nums) {
    let maxSum = nums[0];
    let currentSum = nums[0];

    for (let i = 1; i < nums.length; i++) {
      debugger
      currentSum = Math.max(nums[i], currentSum + nums[i]);
      maxSum = Math.max(maxSum, currentSum);
    }

    return maxSum;
  };

  console.log(maxSubArray([-2,1,-3,4,-1,2,1,-5,4]));
  

  return (
    <div>Sliding</div>
  )
}

export default Sliding