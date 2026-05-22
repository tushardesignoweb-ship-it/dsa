import React from 'react'

const Recursions = () => {

    // const findSubSets = (arr, ind = 0, temp = [], ans = []) => {
    //     debugger
    //     if (ind == arr.length) {
    //       ans.push([...temp]);  // Push a copy of the current subset to the result array
    //       return;
    //     }

    //     // Include the current element
    //     temp.push(arr[ind]);
    //     findSubSets(arr, ind + 1, temp, ans);

    //     // Exclude the current element
    //     temp.pop();
    //     findSubSets(arr, ind + 1, temp, ans);

    //     return ans;
    //   }

    //   console.log(findSubSets([1, 2, 3]));

    // const subSetsSum = (arr, sum, ind = 0, tempSum = 0) => {
    //     debugger
    //     if(sum == tempSum) return true
    //     if(ind >= arr.length) return false

    //     let recCall1 = subSetsSum(arr, sum, ind+1, tempSum+arr[ind])
    //     let recCall2 = subSetsSum(arr, sum, ind+1, tempSum)
    //     return recCall1 || recCall2  
    // }

    // console.log(subSetsSum([3, 37, 4, 12, 5, 2],9))

    const permutations = (arr, i = 0, ans = []) => {
        debugger
        if (i == arr.length) {
            ans.push([...arr]);  // Use a copy of arr to prevent mutation issues
            return;
        }
        for (let j = i; j < arr.length; j++) {
            // Swap elements
            [arr[i], arr[j]] = [arr[j], arr[i]];

            // Recursive call
            permutations(arr, i + 1, ans);

            // Restore the original array (backtrack)
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return ans;
    };

    // console.log(permutations([1, 2, 3]));

    let keys = [
        "",
        "",
        "abc",
        "def",
        "ghi",
        "jkl",
        "mno",
        "pqrs",
        "tuv",
        "wxyz"
    ];
    const phoneDigits = (a, n, temp = "", i, ans = []) => {
        debugger

        if (i == n) {
            ans.push(temp)
            return;
        }
        for (let j = 0; j < keys[a[i]].length; j++) {
            phoneDigits(a, n, temp + keys[a[i]][j], i + 1, ans)
        }
        return ans;
    }

    // console.log(phoneDigits([2,4],2,"",0))

    const combinationSum = (candidates, target, i = 0, curSum = 0, temp = [], ans = []) => {
        debugger
        if (curSum > target) {
            return;
        }
        if (i == candidates.length) {
            if (curSum == target) {
                ans.push([...temp]);
            }
            return;
        }
        curSum += candidates[i]
        temp.push(candidates[i])
        combinationSum(candidates, target, i, curSum, temp, ans)
        curSum -= candidates[i]
        temp.pop()
        combinationSum(candidates, target, i + 1, curSum, temp, ans)
        return ans;
    }

    // console.log(combinationSum([2, 3, 6, 7], 7))

    const printNum = (num) => {
        if (num === 0) return num;
        console.log(num)
        return printNum(num - 1);
    }
    // console.log(printNum(5))

    const sumOfN = (num, sum) => {
        if (num === 0) return sum;
        // console.log(sum)
        return sumOfN(num - 1, sum += num)
    }
    // console.log(sumOfN(5, 0))

    const factorial = (num, mul) => {
        if (num === 0) return mul

        let factorialSum = num * mul

        return factorial(num - 1, factorialSum)
    }

    // console.log(factorial(5, 1))

    const fibonacci = (num) => {
        debugger
        if (num === 0) return 0
        if (num === 1) return 1
        return fibonacci(num - 1) + fibonacci(num - 2);
    }

    // console.log(fibonacci(7))

    const reverseString = (str, n, temp) => {
        // debugger
        if (n === 0) return temp + str[n];

        let tempStr = temp + str[n];

        return reverseString(str, n - 1, tempStr);
    }

    // console.log(reverseString("hello", 4, ""));

    const isPalindrome = (str, n) => {
        if (n === 0) return true;
        if (str[n] !== str[str.length - 1 - n]) {
            return false;
        }
        return isPalindrome(str, n - 1);
    }

    // console.log(isPalindrome("madam", 5))

    const sumOfArray = (arr, n, temp) => {
        debugger
        if (n === 0) return arr[n];

        return arr[n] + sumOfArray(arr, n - 1)
    }

    // console.log(sumOfArray([1, 2, 3, 4], 3));

    const maxElement = (arr, i = 0, max = arr[0]) => {
        if (i === arr.length) return max;

        if (arr[i] > max) {
            max = arr[i];
        }

        return maxElement(arr, i + 1, max);
    };

    // console.log(maxElement([3, 7, 2, 9, 5, 10])); // 10

    const checkSorted = (arr, prev, next) => {
        if (prev >= arr.length - 1 && next >= arr.length - 1) return true;
        if (arr[prev] > arr[next]) {
            return false;
        }
        return checkSorted(arr, prev + 1, next + 1)
    }

    // console.log(checkSorted([1, 2, 3, 5, 6], 0, 1))

    const subsequences = (s) => {
        const result = [];

        const dfs = (index, current) => {
            debugger
            // Base case
            if (index === s.length) {
                result.push(current);
                return;
            }

            // 1️⃣ Include current character
            dfs(index + 1, current + s[index]);

            // 2️⃣ Exclude current character
            dfs(index + 1, current);
        };

        dfs(0, "");
        return result;
    };

    // console.log(subsequences("ab"));

    const generatePermutations = (str) => {
        const toCharArray = (str) => {
            const arr = [];
            for (let i = 0; i < str.length; i++) {
                arr[i] = str[i];
            }
            return arr;
        };

        const chars = toCharArray(str);
        const used = new Array(chars.length).fill(false);
        const result = [];


        const dfs = (current) => {
            // Base case
            if (current.length === chars.length) {
                result.push(current);
                return;
            }

            for (let i = 0; i < chars.length; i++) {
                debugger
                if (used[i] === true) {
                    // skip manually (no continue keyword)
                } else {
                    used[i] = true;
                    dfs(current + chars[i]);
                    used[i] = false; // backtrack
                }
            }
        };

        dfs("");
        return result;
    };

    // console.log(generatePermutations("abc"));

    const printEvenNumbers = (n, arr) => {
        if (n === 0) return arr;

        printEvenNumbers(n - 1, arr)

        if (n % 2 === 0) {
            arr.push(n)
        }

        return arr;
    }

    // console.log(printEvenNumbers(10, []));

    const printOddNumbers = (n, arr) => {
        if (n === 0) return arr;
        printOddNumbers(n - 1, arr);
        if (n % 2 !== 0) {
            arr.push(n);
        }
        return arr
    }
    // console.log(printOddNumbers(10, []));

    const sumOfSquares = (n, prdSum) => {
        if (n === 0) return prdSum;
        let sum = n * n + prdSum;

        return sumOfSquares(n - 1, sum);
    }
    // console.log(sumOfSquares(3, 0));

    const productOfArr = (arr, n, prd) => {
        if (n === arr.length) return prd;
        let newPrd = arr[n] * prd;
        return productOfArr(arr, n + 1, newPrd);
    }

    // console.log(productOfArr([1, 2, 3, 4], 0, 1));

    const removeAFromString = (str, n, res) => {
        if (str.length === n) return res;
        if (str[n] !== 'a') {
            res += str[n]
        }
        return removeAFromString(str, n + 1, res)
    }
    // console.log(removeAFromString("banana", 0, ""));

    const replacePi = (str, n, res) => {
        if (str.length === n) return res;
        let isPie = false;
        if (str[n] === "p" && str[n + 1] === "i") {
            isPie = true
            res += "3.14"
        } else {
            res += str[n]
        }
        return replacePi(str, isPie ? n + 2 : n + 1, res)
    }

    // console.log(replacePi("pipijhdsadasdpikjbsjdasdpi", 0, ""));

    const checkReverseString = (s1, s2, n) => {
        if (s1.length - 1 === n) return true;
        if (s1[n] !== s2[s2.length - 1 - n]) {
            return false;
        }
        return checkReverseString(s1, s2, n + 1)
    }

    // console.log(checkReverseString("abcs", "scba", 0));

    const moveXtoEnd = (str, n, res, xCount) => {
        if (str.length === n) return `${res}${xCount}`;
        if (str[n] !== "x") {
            res += str[n]
        } else {
            xCount += str[n]
        }

        return moveXtoEnd(str, n + 1, res, xCount)
    }

    // console.log(moveXtoEnd('axbxcdx', 0, "", ""));

    const firstOccurenceElm = (arr, n, x) => {
        if (n === arr.length - 1) return;
        if (arr[n] === x) {
            return n
        }

        return firstOccurenceElm(arr, n + 1, x)
    }

    // console.log(firstOccurenceElm([4, 2, 2, 7,9], 0, 7));

    const lastOccurenceElm = (arr, n, x, lastOccurence) => {
        if (n === arr.length - 1) return lastOccurence;
        if (arr[n] === x) {
            lastOccurence = n
        }

        return lastOccurenceElm(arr, n + 1, x, lastOccurence)
    }

    // console.log(lastOccurenceElm([4, 2, 2, 7, 9], 0, 2, 0));

    const reverseArray = (arr, n, res) => {
        if (n === arr.length) return res;
        res.push(arr[arr.length - 1 - n])

        return reverseArray(arr, n + 1, res);
    }

    // console.log(reverseArray([1, 2, 3, 4, 5], 0, []))

    const findAllIndices = (arr, x, n, res) => {
        if (n === arr.length) return res;

        if (arr[n] === x) {
            res.push(n)
        }

        return findAllIndices(arr, x, n + 1, res);

    }

    // console.log(findAllIndices([1, 2, 3, 2, 4, 2], 2, 0, []))

    const generateSubsequences = (arr) => {
        const result = []

        const dfs = (index, current) => {
            debugger
            if (index === arr.length) {
                result.push(current)
                return;
            }

            let modifiedArr = [...current, arr[index]]

            dfs(index + 1, modifiedArr)
            dfs(index + 1, current)
        }

        dfs(0, []);
        return result;

    }

    // console.log(generateSubsequences([1, 2]));

    const subsetsWithSumK = (arr, k) => {
        const result = [];

        const dfs = (index, current, sum) => {
            debugger
            // Base case
            if (index === arr.length) {
                if (sum === k) {
                    result.push([...current]); // copy subset
                }
                return;
            }

            // 1️⃣ Take element
            current.push(arr[index]);
            dfs(index + 1, current, sum + arr[index]);

            // Backtrack
            current.pop();

            // 2️⃣ Not take element
            dfs(index + 1, current, sum);
        };

        dfs(0, [], 0);
        return result;
    };

    // console.log(subsetsWithSumK([1, 2, 1], 2))

    const stringPalidromePartitions = (str) => {
        const result = [];

        // 🔹 Check palindrome without inbuilt methods
        const isPalindrome = (s, left, right) => {
            while (left < right) {
                if (s[left] !== s[right]) return false;
                left++;
                right--;
            }
            return true;
        };

        // 🔹 Build substring manually (no substring/slice)
        const buildString = (s, start, end) => {
            let temp = "";
            for (let i = start; i <= end; i++) {
                temp += s[i];
            }
            return temp;
        };

        const dfs = (index, current) => {
            debugger
            // Base case
            if (index === str.length) {
                result.push([...current]);
                return;
            }

            // Try all cuts
            for (let i = index; i < str.length; i++) {

                if (isPalindrome(str, index, i)) {

                    // Manually create substring
                    const part = buildString(str, index, i);

                    current.push(part);   // choose
                    dfs(i + 1, current); // explore
                    current.pop();       // backtrack
                }
            }
        };

        dfs(0, []);
        return result;
    };

    // console.log(stringPalidromePartitions("aab"));

    const findCombinations = (n, k) => {
        const result = [];

        const dfs = (index, current) => {
            // Base case → picked k elements
            if (current.length === k) {
                result.push([...current]);
                return;
            }

            // Loop forward only
            for (let i = index; i <= n; i++) {
                current.push(i);
                dfs(i + 1, current);
                current.pop();
            }
        };

        dfs(1, []);
        return result;
    };

    // console.log(findCombinations(4, 2));

    const changeCase = (str) => {

    }

    // console.log(changeCase('a1b'))

    const generateSubsequencesWithBacktracking = (arr) => {
        const result = []

        const dfs = (index, current) => {
            debugger
            if (index === arr.length) {
                result.push([...current])
                return;
            }

            current.push(arr[index])
            dfs(index + 1, current)
            current.pop();
            dfs(index + 1, current)
        }

        dfs(0, []);
        return result;

    }

    // console.log(generateSubsequencesWithBacktracking([1, 2, 3]));

    const permutationsOfArray = (arr) => {
        const result = [];
        const backtrack = (start) => {
            debugger
            // Base case → permutation formed
            if (start === arr.length) {
                result.push([...arr]); // copy array
                return;
            }

            for (let i = start; i < arr.length; i++) {
                // 1️⃣ Choose (swap)
                [arr[start], arr[i]] = [arr[i], arr[start]];

                // 2️⃣ Explore
                backtrack(start + 1);

                // 3️⃣ Undo (swap back)
                [arr[start], arr[i]] = [arr[i], arr[start]];
            }
        };

        backtrack(0);
        return result;
    }


    // console.log(permutationsOfArray([1, 2, 3]));

    const permutationsOfString = (str) => {
        let arr = [];
        for (let i = 0; i < str.length; i++) {
            arr[i] = str[i];
        }

        const result = [];
        const backtrack = (start) => {
            // debugger
            if (start === arr.length) {
                let perm = "";
                for (let i = 0; i < arr.length; i++) {
                    perm += arr[i];
                }
                result.push(perm);
                return;
            }

            for (let i = start; i < arr.length; i++) {
                // Swap
                let temp = arr[start];
                arr[start] = arr[i];
                arr[i] = temp;

                backtrack(start + 1);

                // Backtrack (undo swap)
                temp = arr[start];
                arr[start] = arr[i];
                arr[i] = temp;
            }

        }

        backtrack(0)
        return result;
    }

    // console.log(permutationsOfString("ab"))

    const letterCombinationsPhone = (digits) => {
        if (!digits.length) return [];

        const map = {
            2: "abc",
            3: "def",
            4: "ghi",
            5: "jkl",
            6: "mno",
            7: "pqrs",
            8: "tuv",
            9: "wxyz",
        };

        const result = [];

        const dfs = (index, current) => {
            debugger
            if (index === digits.length) {
                result.push(current.join(""));
                return;
            }

            const letters = map[digits[index]];

            for (let i = 0; i < letters.length; i++) {

                // ✅ Choose
                current.push(letters[i]);

                // ✅ Explore
                dfs(index + 1, current);

                // ✅ Backtrack (undo choice)
                current.pop();
            }
        };

        dfs(0, []);
        return result;
    };

    // console.log(letterCombinationsPhone("23"));

    const letterCasePermutation = (s) => {
        const result = [];

        const dfs = (index, current) => {
            debugger
            if (index === s.length) {
                result.push(current);
                return;
            }

            const char = s[index];

            // check if letter
            if (
                (char >= 'a' && char <= 'z') ||
                (char >= 'A' && char <= 'Z')
            ) {
                dfs(index + 1, current + char.toLowerCase());
                dfs(index + 1, current + char.toUpperCase());
            } else {
                dfs(index + 1, current + char);
            }
        };

        dfs(0, "");
        return result;
    };

    // console.log(letterCasePermutation("a1b"));

    const generateValidParenthesis = (n) => {
        const result = [];

        const dfs = (str, open, close) => {
            debugger
            if (str.length === 2 * n) {
                result.push(str);
                return;
            }

            // add "("
            if (open < n) {
                dfs(str + "(", open + 1, close);
            }

            // add ")"
            if (close < open) {
                dfs(str + ")", open, close + 1);
            }
        };

        dfs("", 0, 0);

        return result;
    };

    // console.log(generateValidParenthesis(2));

    const subsetsWithDup = (nums) => {
        nums.sort((a, b) => a - b);
        const result = [];

        const dfs = (index, current) => {
            debugger
            if (index === nums.length) {
                result.push([...current]);
                return;
            }
            // TAKE
            current.push(nums[index]);
            dfs(index + 1, current);

            // BACKTRACK
            current.pop();

            // SKIP DUPLICATES
            let nextIndex = index + 1;
            while (nextIndex < nums.length && nums[nextIndex] === nums[index]) {
                nextIndex++;
            }

            // NOT TAKE
            dfs(nextIndex, current);
        };

        dfs(0, []);
        return result;
    };

    // console.log(subsetsWithDup([1, 2, 2]));

    const maxUniqueSplit = (s) => {
        let maxCount = 0;
        const set = new Set();

        const dfs = (index) => {
            // Base case
            if (index === s.length) {
                maxCount = Math.max(maxCount, set.size);
                return;
            }

            let current = "";

            for (let i = index; i < s.length; i++) {
                current += s[i]; // build substring

                if (!set.has(current)) {
                    // choose
                    set.add(current);

                    // explore
                    dfs(i + 1);

                    // backtrack
                    set.delete(current);
                }
            }
        };

        dfs(0);
        return maxCount;
    };

    // console.log(maxUniqueSplit("ababccc")); // 5/
    const generateNumbers = (arr, k) => {
        const result = [];

        const dfs = (index, current) => {
            debugger
            if (index === arr.length) {
                result.push(current.join(""));
                return;
            }

            for (let i = 0; i < arr.length; i++) {
                current.push(arr[i]);
                dfs(index + 1, current);
                current.pop();
            }
        };

        dfs(0, []);
        return result;
    };

    // console.log(generateNumbers([1, 2]));
    // ["111","112","121","122","211","212","221","222"]

    const combinaions = () => {

    }
    console.log()

    return (
        <div>Recursions</div>
    )
}

export default Recursions    