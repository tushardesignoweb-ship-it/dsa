import React from 'react'

const Dp = () => {

  function fibonacciMemo(n, memo = {}) {
    // debugger
    if (n <= 1) return n;

    console.log(memo);
    if (memo[n]) return memo[n]; // Return cached result if available

    memo[n] = fibonacciMemo(n - 1, memo) + fibonacciMemo(n - 2, memo); // Store result in memo
    return memo[n];
  }

  // console.log(fibonacciMemo(10)); // Output: 55

  function fibonacciTab(n) {
    if (n <= 1) return n;

    let dp = new Array(n + 1).fill(0);
    dp[1] = 1;

    for (let i = 2; i <= n; i++) {
      dp[i] = dp[i - 1] + dp[i - 2]; // Build solution iteratively
    }

    return dp[n];
  }

  // console.log(fibonacciTab(10)); // Output: 55


  var deleteAndEarn = function (nums) {
    if (nums.length === 0) return 0;

    let maxVal = Math.max(...nums);

    const points = new Array(maxVal + 1).fill(0);
    for (let num of nums) {
      points[num] += num;
    }

    const dp = new Array(maxVal + 1).fill(0);
    dp[0] = 0;
    dp[1] = points[1];

    for (let i = 2; i <= maxVal; i++) {
      debugger
      dp[i] = Math.max(
        dp[i - 1],
        dp[i - 2] + points[i]
      );
    }

    return dp[maxVal];
  };

  // console.log(deleteAndEarn([3, 4, 2]));

  const contiguous = (arr) => {
    const n = arr.length;
    const memo = new Array(n);
    let maxSum = -Infinity;
    debugger
    const maxEndingAt = (i) => {
      debugger
      // Base case
      if (i === 0) {
        maxSum = Math.max(maxSum, arr[0]);
        return arr[0];
      }

      // Memoized result
      if (memo[i] !== undefined) return memo[i];

      // Recursive relation
      const current =
        Math.max(arr[i], arr[i] + maxEndingAt(i - 1));

      // Update global maximum
      maxSum = Math.max(maxSum, current);

      memo[i] = current;
      return current;
    };

    // Trigger recursion from last index
    maxEndingAt(n - 1);

    return maxSum;
  };

  // console.log(contiguous([-2, 1, -3, 4, -1, 2, 1, -5, 4]));

  const contiguousTab = (nums) => {
    const n = nums.length;
    const dp = new Array(n);

    dp[0] = nums[0];
    let maxSum = dp[0];

    for (let i = 1; i < n; i++) {
      dp[i] = Math.max(
        nums[i],
        nums[i] + dp[i - 1]
      );
      maxSum = Math.max(maxSum, dp[i]);
    }

    return maxSum;
  };

  // console.log(contiguousTab([-2, 1, -3, 4, -1, 2, 1, -5, 4]));

  const canJump = (nums) => {
    const n = nums.length;
    const memo = new Array(n).fill(undefined);
    debugger
    const dfs = (i) => {
      debugger
      // ✅ Base case: reached or crossed last index
      if (i >= n - 1) return true;

      // ❌ If already computed, return stored result
      if (memo[i] !== undefined) return memo[i];

      // Try all possible jumps from current index
      const maxJump = nums[i];
      for (let step = 1; step <= maxJump; step++) {
        debugger
        if (dfs(i + step)) {
          memo[i] = true;
          return true;
        }
      }

      // If no jump works
      memo[i] = false;
      return false;
    };

    return dfs(0);
  };

  // console.log(canJump([2, 3, 1, 1, 4])); // true

  const decodeWays = (code) => {
    const n = code.length;
    const memo = new Array(n).fill(undefined);

    const dfs = (i) => {
      debugger
      // ✅ Base case: reached end of string
      if (i === n) return 1;

      // ❌ Invalid case: leading zero
      if (code[i] === '0') return 0;

      // 🔁 Memoized result
      if (memo[i] !== undefined) return memo[i];

      // 1️⃣ Take one digit
      let ways = dfs(i + 1);

      // 2️⃣ Take two digits (if valid 10–26)
      if (
        i + 1 < n &&
        (code[i] === '1' || (code[i] === '2' && code[i + 1] <= '6'))
      ) {
        ways += dfs(i + 2);
      }

      memo[i] = ways;
      return ways;
    };

    return dfs(0);
  };

  // console.log(decodeWays("226")); // 3

  const coinChange = (coins, amount) => {
    // memo[remain] = minimum coins needed for `remain`
    const memo = new Array(amount + 1).fill(-1);

    const dfs = (remain) => {
      debugger
      // ✅ exact amount formed
      if (remain === 0) return 0;

      // ❌ invalid path
      if (remain < 0) return Infinity;

      // 🔁 already computed
      if (memo[remain] !== -1) return memo[remain];

      let minCoins = Infinity;

      for (let i = 0; i < coins.length; i++) {
        const res = dfs(remain - coins[i]);
        if (res !== Infinity) {
          minCoins = Math.min(minCoins, res + 1);
        }
      }

      memo[remain] = minCoins;
      return minCoins;
    };

    const result = dfs(amount);
    return result === Infinity ? -1 : result;
  };

  // console.log(coinChange([1, 2, 5], 11)); // 3

  const adjacent = (nums) => {
    const length = nums.length;

    const dfs = (n) => {
      debugger
      // ✅ Base case: no elements left
      if (n >= length) return 0;

      // 1️⃣ Skip current element
      const skip = dfs(n + 1);

      // 2️⃣ Take current element
      const take = nums[n] + dfs(n + 2);

      // Return the better choice
      return Math.max(skip, take);
    };

    return dfs(0);
  };

  // console.log(adjacent([2, 7, 9, 3, 1])); // 12

  const countWays = (n) => {
    const dfs = (curr) => {
      // ✅ base case: reached exactly n
      if (curr === n) return 1;

      // ❌ exceeded n (invalid path)
      if (curr > n) return 0;

      // 🔁 try all 3 jumps
      return dfs(curr + 1) + dfs(curr + 2) + dfs(curr + 3);
    };

    return dfs(0);
  };

  // console.log(countWays(4)); // 7

  const countWaysMemo = (n) => {
    let memo = {};

    const dfs = (curr) => {
      if (curr === n) return 1;
      if (curr > n) return 0;

      if (memo[curr] !== undefined) return memo[curr];

      memo[curr] =
        dfs(curr + 1) +
        dfs(curr + 2) +
        dfs(curr + 3);

      return memo[curr];
    };

    return dfs(0);
  };

  console.log(countWaysMemo(4)); // 7

  return (
    <div>Dp</div>
  )
}

export default Dp;