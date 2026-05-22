import React, { useRef, useState } from 'react'
import { flushSync } from 'react-dom'


const Atoz = () => {

    const twoSum = (arr, target) => {
        let seen = {}
        debugger
        for (let i = 0; i < arr.length; i++) {
            let complement = target - arr[i]

            if (seen[complement] !== undefined) {
                return [seen[complement], i]
            }
            seen[arr[i]] = i
        }
    }

    // console.log(twoSum([2, 7, 11, 15], 9))

    const reverseString = (str) => {
        let newStr = ""
        for (let i = 0; i < str.length; i++) {
            newStr += str[str.length - (i + 1)]
        }
        return newStr
    }

    // console.log(reverseString("hello"))

    const validPalindrome = (str) => {
        for (let i = 0; i < str?.length / 2; i++) {
            if (str[i] !== str[str?.length - (i + 1)]) {
                return false
            }
        }
        return true
    }

    // console.log(validPalindrome("racecar"))

    const removeDuplicates = (arr) => {
        const obj = {}
        let res = []

        for (let i = 0; i < arr?.length; i++) {
            obj[arr[i]] = (obj[arr[i]] || 0) + 1
        }

        for (const key in obj) {
            if (parseInt(obj[key]) === 1) {
                res.push(parseInt(key))
            }
        }
        return res;
    }

    // console.log(removeDuplicates([1, 2, 3, 3, 4, 5, 6, 4, 7, 5]))

    const moveZeroes = (arr) => {
        let lastZeroIndex = 0
        let c = 0
        for (let i = 0; i < arr.length; i++) {
            if (arr[i] !== 0) {
                arr[lastZeroIndex] = arr[i]
                lastZeroIndex++
            }
        }

        for (let i = lastZeroIndex; i < arr?.length; i++) {
            arr[i] = 0
        }

        return arr

    }

    // console.log(moveZeroes([0, 1, 0, 3, 12, 0, 0, 4, 5, 6, 7, 8]))

    const validAnagram = (str1, str2) => {
        let obj = {}

        let firstStr = ""
        let secondStr = ""

        if (str1?.length < str2?.length) {
            firstStr = str1
            secondStr = str2
        } else {
            firstStr = str2
            secondStr = str1
        }

        for (let i = 0; i < firstStr.length; i++) {
            obj[firstStr[i]] = true
        }

        for (let i = 0; i < secondStr?.length; i++) {
            if (!obj[secondStr[i]]) {
                return false
            }
        }
        return true;
    }

    // console.log(validAnagram("silent", "listen"))

    const findMinInSortedArr = (arr) => {
        let min = arr[0]
        for (let i = 0; i < arr.length; i++) {
            if (arr[i] < min) {
                min = arr[i]
            }
        }
        return min;
    }

    // console.log(findMinInSortedArr([3, 4, 5, 1, 2]))

    const longestSubStrRepeating = (str) => {
        let charMap = {};
        let left = 0;
        let maxLength = 0;

        for (let right = 0; right < str.length; right++) {
            debugger
            const currentChar = str[right];

            if (charMap[currentChar] >= left) {
                // Move the left pointer if we see a duplicate
                left = charMap[currentChar] + 1;
            }

            charMap[currentChar] = right; // Update the latest index of the character
            maxLength = Math.max(maxLength, right - left + 1);
        }

        console.log(maxLength);
    };

    // Example usage:
    // longestSubStrRepeating("abcabcbb"); // Output: 3 ("abc")

    const subArraySumK = (arr, k) => {
        let left = 0, sum = 0, count = 0;

        for (let right = 0; right < arr.length; right++) {
            sum += arr[right];

            while (sum > k && left <= right) {
                sum -= arr[left];
                left++;
            }

            if (sum === k) {
                count++;
            }
        }

        return count;
    }

    // console.log(subArraySumK([1, 1, 1], 2))

    const productExceptSelf = (arr) => {
        // let nums = []
        // for (let i = 0; i < arr.length; i++) {
        //     let product = 1;
        //     for (let j = 0; j < arr.length; j++) {
        //         if(arr[i] !== arr[j]){
        //             product *= arr[j]
        //         }
        //     }
        //     nums[i] = product
        // }
        // return nums

        const n = arr.length;
        const result = [];

        let prefix = 1;
        for (let i = 0; i < n; i++) {
            result[i] = prefix;
            prefix *= arr[i];
        }

        let suffix = 1;
        for (let i = n - 1; i >= 0; i--) {
            result[i] *= suffix;
            suffix *= arr[i];
        }
        console.log(result);


        return result;
    }

    // console.log(productExceptSelf([1, 2, 3, 4]))

    const longestConsecutiveSeq = (arr) => {
        let temp = arr.sort((a, b) => a - b)
        console.log(temp);

        let maxCount = 0
        let count = 0;
        for (let i = 0; i <= temp.length; i++) {
            // debugger
            if (arr[i] + 1 === arr[i + 1]) {
                count++
            } else {
                count = 0
            }
            if (maxCount < count) {
                maxCount = count;
            }
        }

        return maxCount + 1;

    }

    // console.log(longestConsecutiveSeq([100, 101, 102, 1, 3, 2]))

    const rotateArray = (arr, k) => {
        // let first = []
        // let second = []

        // for (let i = 0; i < arr.length; i++) {
        //     if (i <= k) {
        //         first.push(arr[i])
        //     } else {
        //         second.push(arr[i])
        //     }
        // }

        // return [...second, ...first]

        const reverse = (arr, start, end) => {
            while (start < end) {
                let temp = arr[start];
                arr[start] = arr[end];
                arr[end] = temp;
                start++;
                end--;
            }
        };

        // k  arr.length;

        // Step 1: Reverse entire array
        reverse(arr, 0, arr.length - 1);

        // Step 2: Reverse first k elements
        reverse(arr, 0, k - 1);

        // Step 3: Reverse remaining elements
        reverse(arr, k, arr.length - 1);

        console.log(arr);

    }

    // console.log(rotateArray([1, 2, 3, 4, 5, 6, 7], 3))

    const majorityElm = (arr) => {
        let charMap = {}
        let majority = 0;

        for (let i = 0; i < arr.length; i++) {
            charMap[arr[i]] = (charMap[arr[i]] || 0) + 1
        }

        for (const key in charMap) {
            if (parseInt(charMap[key]) > majority) {
                majority = key
            }
        }

        return majority;

    }

    // console.log(majorityElm([3, 4, 5, 3, 4, 3, 4, 3]))


    // MATRIX-----------------------------------

    const spiralMatrix = (arr) => {
        let top = 0, bottom = arr.length - 1;
        let left = 0, right = arr[0].length - 1;

        while (top <= bottom && left <= right) {
            // debugger
            for (let i = left; i <= right; i++) console.log(arr[top][i]);
            top++;

            for (let i = top; i <= bottom; i++) console.log(arr[i][right]);
            right--;

            if (top <= bottom) {
                for (let i = right; i >= left; i--) console.log(arr[bottom][i]);
                bottom--;
            }
            if (left <= right) {
                for (let i = bottom; i >= top; i--) console.log(arr[i][left]);
                left++;
            }
        }
    }

    // console.log(spiralMatrix([
    //     [1, 2, 3],
    //     [4, 5, 6],
    //     [7, 8, 9]
    // ]))

    const threeSum = (arr) => {
        const result = [];
        arr.sort((a, b) => a - b); // Step 1: Sort the array

        for (let i = 0; i < arr.length - 2; i++) {
            // Skip duplicates for `i`
            if (i > 0 && arr[i] === arr[i - 1]) continue;

            let left = i + 1;
            let right = arr.length - 1;

            while (left < right) {
                const sum = arr[i] + arr[left] + arr[right];

                if (sum === 0) {
                    result.push([arr[i], arr[left], arr[right]]);

                    // Skip duplicates for `left` and `right`
                    while (arr[left] === arr[left + 1]) left++;
                    while (arr[right] === arr[right - 1]) right--;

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

    //   console.log(threeSum([-1, 0, 1, 2, -1, -4]));

    // pollyfils

    // if (!Array.prototype.map) {
    Array.prototype.myMap = function (callback) {

        const result = [];

        for (let i = 0; i < this.length; i++) {
            result.push(callback(this[i], i, this));
        }

        return result;
    };
    // }

    // console.log([1,2,3,4,5].myMap((arr)=>arr))

    Array.prototype.myFilter = function (callback) {
        const result = []

        for (let i = 0; i < this.length; i++) {
            if (callback(this[i], i, this)) {
                temp.push(this[i])
            }
        }
        return temp;
    }

    // console.log([1,2,3,4,5].myMap((arr)=>arr > 2 ? arr : 0))

    Array.prototype.myReduce = function (callback) {
        var accumulator = initialValue;

        for (let i = 0; i < this.length; i++) {
            accumulator = accumulator ? cb(accumulator, this[i], i, this) : this[i]
        }

        return accumulator;
    }

    // console.log([1, 2, 3, 4, 5].reduce((acc, curr, i) => acc + 1))


    let car1 = {
        color: 'red',
        company: "Ferrari",
    }

    function purchaseCar(currency, price) {
        console.log(`${this.color} = ${this.company}, ${currency} = ${price}`)
    }

    Function.prototype.myCall = function (context = {}, ...args) {
        if (typeof this !== 'function') {
            throw new Error(this + "It's not Callable")
        }



        console.log(this);
        context.fn = this;
        context.fn(...args)
    }

    // purchaseCar.myCall(car1, "$", 500000)

    Function.prototype.myApply = function (context = {}, args = []) {
        if (typeof this !== 'function') {
            throw new Error(this + "It's not Callable")
        }

        if (!Array.isArray(args)) {
            throw new TypeError("CreateListFromArrayLike called on non-object");
        }

        context.fn = this;
        context.fn(...args)
    }

    // purchaseCar.myApply(car1, ["$", 500000])

    Function.prototype.myBind = function (context = {}, ...args) {
        if (typeof this !== 'function') {
            throw new Error(this + "It's not Callable")
        }

        context.fn = this;
        return function (...newArgs) {
            return context.fn(...args, ...newArgs);
        }
    }

    // purchaseCar.myApply(car1, ["$", 500000])

    const newFunc = purchaseCar.myBind(car1);

    // console.log(newFunc("$", 500000));

    // const closure = () => {
    //     let a = []
    //     for (let i = 0; i < 1000000; i++) {
    //         a[i] = i + i
    //     }

    //     return function (index){
    //         console.log(a[index])
    //     }
    // }

    // const sd = closure()
    // console.time("3")
    // console.log(sd(3));
    // console.timeEnd("3")
    // console.time("10")
    // console.log(sd(10));
    // console.timeEnd("10")


    function createCounter() {
        let count = 0;

        return {
            increment() {
                count++;
                return this; // allows chaining
            },
            decrement() {
                count--;
                return this; // allows chaining
            },
            print() {
                console.log(count);
                return this; // allows chaining
            }
        };
    }

    //   const counter = createCounter();

    //   counter.increment().increment().decrement().print(); // Output: 1


    const closureFunc = () => {
        let a = 'dssdf'

        return function (a) {
            console.log(a)
        }
    }

    // const fun1 = closureFunc()
    // // console.log(fun1("hjh"))

    // debugger
    // x = 20
    // console.log('x1',x)
    // let x 
    // console.log('x2',x)


    // function regularFunc() {
    //     console.log(this);
    //   }

    //   const arrowFunc = () => {
    //     console.log(this);
    //   };

    //   const obj = {
    //     method: regularFunc,
    //     arrow: arrowFunc,
    //   };

    //   obj.method(); // `this` = obj
    //   obj.arrow();


    const p1 = {
        xp1: "I am inside P1",
    };
    const p2 = {
        xp2: "I am inside p2",
        __proto__: p1,
    };
    const p3 = {
        xp3: "I am inside p3",
        __proto__: p2,
    };

    // console.log(p2);

    const pairSum = (arr, k) => {
        let numsArr = arr.sort((a, b) => a - b);

        let left = 0
        let right = arr.length - 1

        while (left < right) {
            let sum = numsArr[left] + numsArr[right]
            if (sum === k) {
                return [arr[left], arr[right]]
            } else if (sum > k) {
                right--
            } else {
                left++
            }
        }

    }

    // console.log(pairSum([2, 7, 11, 15], 18))

    const maxPairProduct = (arr) => {

        // let maxProduct = 0

        // for (let i = 0; i < arr.length; i++) {
        //     let productSum = 1
        //     for (let j = i + 1; j < arr.length; j++) {
        //         productSum = arr[i] * arr[j]
        //     }

        //     if (productSum > maxProduct) {
        //         maxProduct = productSum
        //     }
        // }

        // return maxProduct;

        let largest = arr[0]
        let secondLargest = arr[0]

        for (let i = 0; i < arr.length; i++) {
            if (arr[i] > largest) {
                largest = arr[i]
            }

            if (arr[i] > secondLargest && arr[i] < largest) {
                secondLargest = arr[i]
            }
        }

        return largest * secondLargest

    }

    // console.log(maxPairProduct([1, 5, 3, 2, 4]))

    const firstNonRepeating = (arr) => {
        let numMap = {}

        for (let i = 0; i < arr.length; i++) {
            numMap[arr[i]] = (numMap[arr[i]] || 0) + 1
        }

        for (const num in numMap) {
            if (parseInt(numMap[num]) === 1) {
                return parseInt(num)
            }
        }

    }

    // console.log(firstNonRepeating([9, 4, 9, 6, 7, 4]))

    // const reverseStringWords = (str) => {

    //     let newStr = ""
    //     let whiteSpaces = [0]
    //     for (let i = 0; i < str.length; i++) {
    //         newStr += str[str.length - 1 - i]
    //         if (newStr[i] === " ") {
    //             whiteSpaces.push(i)
    //         }
    //     }

    //     const reverseString = (str) => {
    //         let reversed = "";
    //         for (let i = str.length - 1; i >= 0; i--) {
    //             reversed += str[i];
    //         }
    //         return reversed;
    //     };


    //     whiteSpaces.push(str.length - 1)


    //     let temp = ""
    //     for (let i = 0; i < whiteSpaces?.length; i++) {
    //         debugger
    //         let e = ""
    //         for (let j = whiteSpaces[i]; j <= whiteSpaces[i + 1]; j++) {
    //             e += newStr[j]
    //         }
    //         temp += reverseString(e)
    //     }

    //     return temp;

    // }

    const reverseStringWords = (str) => {
        // Step 1: Find length of the string
        let len = 0;
        while (str[len] !== undefined) {
            len++;
        }
    
        let result = "";
        let i = len - 1;
    
        while (i >= 0) {
            debugger
            // Skip trailing/multiple spaces
            while (i >= 0 && str[i] === " ") {
                i--;
            }
    
            // If end of string has spaces, break
            if (i < 0) break;
    
            // Find end of word
            let end = i;
    
            // Move to the start of the word
            while (i >= 0 && str[i] !== " ") {
                i--;
            }
    
            // Build word character-by-character
            let word = "";
            let j = i + 1;
            while (j <= end) {
                word += str[j];
                j++;
            }
    
            // Append word to result
            if (result !== "") {
                result += " ";
            }
            result += word;
        }
    
        return result;
    };
    
    // console.log(reverseStringWords("  Hello   World from  JS  "));
    // Output: "JS from World Hello"
    

    // console.log(reverseStringWords("the sky is blue"))

    const checkPalindrome = (str) => {
        for (let i = 0; i < str.length / 2; i++) {
            if (str[i] !== str[str.length - 1 - i]) {
                return false
            }
        }

        return true;
    }

    // console.log(checkPalindrome("racecar"))

    const stringCompress = (str) => {
        let newStr = "";

        let currentChar = str[0]
        let count = 1;
        for (let i = 1; i <= str.length; i++) {
            if (currentChar === str[i]) {
                count++
            } else {
                newStr += currentChar + String(count)
                currentChar = str[i]
                count = 1
            }
        }

        return newStr;

    }

    // console.log(stringCompress("aabcccccaaa"))

    // const longestCommonPrefix = (arr) => {
    //     let charMap = {}

    //     for (let i = 0; i < 1; i++) {
    //         for (let j = 0; j < arr[i]?.length; j++) {
    //             charMap[arr[i][j]] = true
    //         }
    //     }

    //     for (let i = 1; i < arr.length; i++) {
    //         for (let j = 0; j < arr[i]?.length; j++) {
    //             if(!charMap[arr[i][j]]){

    //             }
    //         }
    //     }

    //     console.log(charMap);

    // }

    const longestCommonPrefix = (arr) => {
        if (arr.length === 0) return "";

        let prefix = "";

        for (let i = 0; ; i++) {
            debugger
            let currentChar = null;

            for (let j = 0; j < arr.length; j++) {
                if (i >= arr[j].length) return prefix;

                if (j === 0) {
                    currentChar = arr[j][i];
                } else if (arr[j][i] !== currentChar) {
                    return prefix;
                }
            }

            prefix += currentChar;
        }
    };


    // console.log(longestCommonPrefix(["flower", "flow", "flight"]))

    const charFrequencyCount = (str) => {

        let charMap = {}

        for (let i = 0; i < str.length; i++) {
            charMap[str[i]] = (charMap[str[i]] || 0) + 1;
        }

        return charMap;
    }

    // console.log(charFrequencyCount("aabbccddeaa"))

    const checkIntersection = (arr1, arr2) => {
        let largestArr = ""
        let smallest = ""
        let result = []

        if (arr1?.length > arr2?.length) {
            largestArr = arr1
            smallest = arr2
        } else {
            largestArr = arr2
            smallest = arr1
        }

        let charMap = {}

        for (let i = 0; i < largestArr?.length; i++) {
            charMap[largestArr[i]] = (charMap[largestArr[i]] || 0) + 1;
        }

        for (let i = 0; i < smallest?.length; i++) {
            if (charMap[smallest[i]]) {
                result.push(smallest[i])
                charMap[smallest[i]]--
                if (!charMap[smallest[i]]) {
                    delete charMap[smallest[i]]
                }
            }
        }

        return result;

    }

    // console.log(checkIntersection([4, 9, 5], [9, 4, 9, 8, 4]))

    const missingNumber = (arr) => {
        for (let i = 0; i < arr.length; i++) {
            if (arr[i] + 1 !== arr[i + 1]) {
                return arr[i] + 1
            }
        }
    }

    // console.log(missingNumber([0, 1, 3]))

    const flattenArray = (arr) => {
        let result = []
        function helper(input) {

            for (let i = 0; i < input.length; i++) {
                if (Array.isArray(input[i])) {
                    helper(input[i])
                } else {
                    result[result.length] = input[i];
                }
            }
        }

        helper(arr)

        return result;

    }

    // console.log(flattenArray([1, [2, [3, 4], 5], 6]))

    const longestSubstrWithRepeatChar = (str) => {
        let charMap = {};
        let maxLength = 0;
        let left = 0;

        for (let right = 0; right < str.length; right++) {
            debugger
            let currentChar = str[right];

            if (charMap[currentChar] !== undefined && charMap[currentChar] >= left) {
                left = charMap[currentChar] + 1;
            }

            charMap[currentChar] = right;

            let windowLength = right - left + 1;
            if (windowLength > maxLength) {
                maxLength = windowLength;
            }
        }

        return maxLength;
    };

    // console.log(longestSubstrWithRepeatChar("abcabcbb")); // Output: 3

    const stringRotation = (str) => {
        let newStr = "";
        for (let i = 0; i < str?.length; i++) {
            newStr += str[str?.length - 1 - i]
        }

        return newStr
    }

    // console.log(stringRotation("waterbottle"))

    const validParenthesis = (str) => {
        let stack = [];

        for (let i = 0; i < str.length; i++) {
debugger
            let char = str[i];

            if (char === '(' || char === '{' || char === '[') {
                stack.push(char);
            } else {
                let last = stack.pop();
                if (
                    (char === ')' && last !== '(') ||
                    (char === '}' && last !== '{') ||
                    (char === ']' && last !== '[')
                ) {
                    return false;
                }
            }
        }

        return stack.length === 0;
    };

    // console.log(validParenthesis("({[]})")); // true
    console.log(validParenthesis("([)]"));   // false

    const removeVowels = (str) => {
        const vowels = {
            a: true,
            e: true,
            i: true,
            o: true,
            u: true,
        }

        let newStr = ""

        for (let i = 0; i < str?.length; i++) {
            if (!vowels[str[i]]) {
                newStr += str[i]
            }
        }

        return newStr;

    }

    // console.log(removeVowels("frontend developer"))

    const memoizeFunc = (fn) => {
        let cache = {};

        return function (...args) {
            const key = JSON.stringify(args)
            if (cache[key]) {
                return cache[key]
            }

            const result = fn(...args)
            cache[key] = result;
            return result;
        }
    }

    const fetchWithRetry = async (url, options, retry = 3, delay = 1000) => {

        try {
            const response = await fetch(url, options);
            if (!response.ok) {
                throw new Error("Error")
            }

            return await response.json();


        } catch (error) {
            if (retry > 0) {
                await new Promise((res) => setTimeout(res, delay));
                await fetchWithRetry(url, options, retry - 1, delay * 2)
            } else {
                throw new Error(`Failed after retries: ${error.message}`);
            }
        }

    }

    const throttle = async (fn, delay) => {

        let lastCall = 0

        return function (...args) {
            const now = new Date().getTime()
            if (now - lastCall >= delay) {
                lastCall = now;
                fn.apply(this, args)
            }
        }

    }

    const user = {
        name: "Alice",
        getName: function () {
            return this.name;
        }
    };

    const getName = user.getName;


    class LRUCache {
        constructor(capacity) {
            this.capacity = capacity
            this.cache = new Map()
        }

        get(key) {
            if (!this.cache.has(key)) return -1

            const value = this.cache.get(key);
            this.cache.delete(key);
            this.cache.set(key, value)
            return value;
        }

        put(key, value) {
            if (this.cache.has(key)) {
                this.cache.delete(key)
            } else if (this.cache.size >= this.capacity) {
                const lruKey = this.cache.keys().next().value
                this.cache.delete(lruKey)
            }
            this.cache.set(key, value)
        }
    }


    const findFirstRepeating = (str) => {
        let charMap = {}

        for (let i = 0; i < str.length; i++) {
            charMap[str[i]] = (charMap[str[i]] || 0) + 1
        }

        for (const key in charMap) {
            if (parseInt(charMap[key]) > 1) {
                return key
            }
        }
    }

    // console.log(findFirstRepeating("abcdefegklk"))

    const groupAnagrams = () => {

    }

    // console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))


    const [visible, setVisible] = useState(false);
    const inputRef = useRef();

    const handleClick = () => {
        flushSync(() => {
            setVisible(true); // DOM is updated immediately
        });
        console.log(visible);        
        inputRef.current?.focus(); // Safe to access DOM now
    };



    return (
        <div>
            <button onClick={handleClick}>Show Input</button>
            {visible && <input ref={inputRef} />}
        </div>
        // <div>AtoZ</div>
    )
}

export default Atoz