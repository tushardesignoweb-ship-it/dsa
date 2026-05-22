import React from 'react';

const Dyp = () => {

    //TRY TO REPRESENT THE PROBLEMS IN TERMS OF INDEX
    //DO ALL POSSIBLE STUFF ON THE INDEX
    //SUM OF ALL STUFFS => COUNT ALL WAYS
    //MIN OF ALL STUFFS => FIND MIN

    function fibonacci(n, memo = {}) {
        debugger
        if (n <= 1) return n;

        if (memo[n]) return memo[n];

        memo[n] = fibonacci(n - 1, memo) + fibonacci(n - 2, memo);

        return memo[n];
    }

    // Example
    // console.log(fibonacci(10)); // 55
    // console.log(fibonacci(40)); // 102334155 (fast!)

    function fibTab(n) {
        if (n <= 1) return n;
        const dp = new Array(n + 1);
        dp[0] = 0;
        dp[1] = 1;

        for (let i = 2; i <= n; i++) {
            debugger
            dp[i] = dp[i - 1] + dp[i - 2];
        }

        return dp[n];
    }

    // console.log(fibTab(6)); // 8


    var rob = function (nums) {
        const n = nums.length;

        if (n === 0) return 0;
        if (n === 1) return nums[0];

        const dp = new Array(n).fill(0);

        dp[0] = nums[0];
        dp[1] = Math.max(nums[0], nums[1]);

        for (let i = 2; i < n; i++) {
            debugger
            dp[i] = Math.max(
                dp[i - 1],          // not pick
                nums[i] + dp[i - 2] // pick
            );
        }

        return dp[n - 1];
    };

    // console.log(rob([2, 7, 9, 3, 1])); // 12

    const climbingStairs = (n, memo = {}) => {
        debugger
        if (n <= 1) return 1; // base case

        if (memo[n]) return memo[n];

        memo[n] =
            climbingStairs(n - 1, memo) +
            climbingStairs(n - 2, memo);

        return memo[n];
    };

    // console.log(climbingStairs(4)); // 5

    const minCostClimbingStairs = (cost) => {
        const n = cost.length;
        const dp = new Array(n).fill(-1);

        const solve = (i) => {
            debugger
            if (i === 0) return cost[0];
            if (i === 1) return cost[1];

            if (dp[i] !== -1) return dp[i];

            dp[i] = cost[i] + Math.min(solve(i - 1), solve(i - 2));
            return dp[i];
        };

        return Math.min(solve(n - 1), solve(n - 2));
    };

    // console.log(minCostClimbingStairs([10, 15, 20])); // 15

    const robs = (nums) => {
        const n = nums.length;
        const dp = new Array(n).fill(-1);

        const solve = (i) => {
            debugger
            if (i < 0) return 0;
            if (i === 0) return nums[0];

            if (dp[i] !== -1) return dp[i];

            const take = nums[i] + solve(i - 2);
            const notTake = solve(i - 1);

            dp[i] = Math.max(take, notTake);
            return dp[i];
        };

        return solve(n - 1);
    };

    console.log(robs([2, 7, 9, 3, 1])); // 12


    return <div>Dyp Component</div>;
}
export default Dyp;