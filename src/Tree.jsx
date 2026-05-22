import React from 'react'

// 🗝️ General Rule of Thumb
// 🪜 Goal	📜 Call order	🌲 Traversal
// Combine / aggregate child results	Call before work	Post - order
// Pass data from parent to children	Do work before call	Pre - order
// Modify both parent and child at once	Do work before and after call	Depends
const Tree = () => {

    class Node {
        constructor(val) {
            this.value = val;
            this.left = null;
            this.right = null;
        }
    }

    class BSTree {
        constructor() {
            this.root = null;
        }

        // Check if the tree is empty
        isTreeEmpty() {
            return this.root === null;
        }

        // Method to add a new node to the tree
        makeTree(val) {
            const newNode = new Node(val);  // Create a new node

            if (this.root === null) {
                this.root = newNode;  // If the tree is empty, set he root to the new node
            } else {
                this.insertNode(this.root, newNode);  // Otherwise,insert the new node
            }
        }

        // Helper function to insert a node in the tree
        insertNode(root, newNode) {
            if (newNode.value < root.value) {  // If the new node value is smaller, go to the left
                if (root.left === null) {
                    root.left = newNode;  // Insert if the left node is null
                } else {
                    this.insertNode(root.left, newNode);  // Recursively //insert in the left subtree
                }
            } else {  // If the new node value is greater, go to the right
                if (root.right === null) {
                    root.right = newNode;  // Insert if the right node is null
                } else {
                    this.insertNode(root.right, newNode);  // Recursively insert in the right subtree
                }
            }
        }

        search(root, val) {
            if (root === null) {
                return false;
            } else if (root.value === val) {
                return true;
            } else if (root.value > val) {
                return this.search(root.left, val);
            } else {
                return this.search(root.right, val);
            }
        }
        preOrder(root) {
            if (root) {
                console.log(root.value)
                this.preOrder(root.left)
                this.preOrder(root.right)
            }
        }
        inOrder(root) {
            debugger
            if (root) {
                this.inOrder(root.left)
                console.log(root.value)
                this.inOrder(root.right)
            }
        }
        postOrder(root) {
            if (root) {
                this.inOrder(root.left)
                this.inOrder(root.right)
                console.log(root.value)
            }
        }
        bfsTraversing(root) {
            let queue = []
            queue.push(root);
            while (queue.length) {
                let current = queue.shift();
                if (current.left) {
                    queue.push(current.left)
                }
                if (current.right) {
                    queue.push(current.right)
                }
                // console.log(current.value)
                console.log(queue)
            }
        }
        minValue(root) {
            if (!root?.left) {
                return root.value;
            } else {
                return this.minValue(root.left);
            }
        }
        maxValue(root) {
            debugger
            if (!root?.right) {
                return root.value;
            } else {
                return this.maxValue(root.right)
            }
        }
        removeNode(value) {
            this.root = this.deletenode(this.root, value); return
        }
        deletenode(root, value) {
            if (root == null) {
                return null;
            }
            if (value < root.value) {
                root.left = this.deletenode(root.left, value);
            } else if (value > root.value) {
                root.right = this.deletenode(root.right, value);
            } else {
                if (!root.left && !root.right) {
                    root = null;
                    return root;
                }
                if (!root.left) {
                    root = root.right;
                    return root;
                }
                if (!root.right) {
                    root = root.left;
                    return root;
                }
                let minValueNode = this.minValue(root.right);
                root.value = minValueNode;
                root.right = this.deletenode(root.right, minValueNode);
            }
            return root;
        }

        findHeight(root) {
            // debugger
            if (root === null) {
                return -1;
            }
            // Recursively find the height of left and right subtrees
            let leftHeight = this.findHeight(root.left);
            let rightHeight = this.findHeight(root.right);

            // Height of the tree is max height of either subtree + 1
            return Math.max(leftHeight, rightHeight) + 1;
        }

        checkBst(root) {
            let prev = null; // Track the previous node's value

            function inOrderCheck(node) {
                debugger
                if (node === null) {
                    return true;
                }

                // Traverse the left subtree
                if (!inOrderCheck(node.left)) {
                    return false;
                }

                // Check the current node's value
                if (prev !== null && node.value <= prev) {
                    return false;
                }

                prev = node.value; // Update previous value

                // Traverse the right subtree
                return inOrderCheck(node.right);
            }

            return inOrderCheck(root);
        }

        leafNodesCount(root) {

            if (!root) {
                return 0; // Base case: if the node is null, it doesn't contribute to the leaf count
            }

            // Check if the node is a leaf node (no left and right children)
            if (!root.left && !root.right) {
                return 1; // Leaf node, so count it as 1
            }

            // Recur for both left and right children and sum up their leaf counts
            return this.leafNodesCount(root.left) + this.leafNodesCount(root.right);
        }

        levelBasedLists(root) {
            const result = [];

            function traverse(node, level) {
                // debugger
                if (!node) return;

                // If the current level doesn't have a list, create one
                if (result.length === level) {
                    result.push([]);
                }

                // Add the current node's value to its respective level
                result[level].push(node.value);

                // Recur for left and right children, with level incremented by 1
                traverse(node.left, level + 1);
                traverse(node.right, level + 1);
            }

            traverse(root, 0); // Start the recursion at level 0 with the root node
            return result;
        }

        countNodes(root) {
            if (!root) return 0;
            let leftNodeCount = this.countNodes(root.left)
            let rightNodeCount = this.countNodes(root.right)
            return 1 + leftNodeCount + rightNodeCount;
        }

        countLeaves(root) {
            // debugger
            if (!root) return 0;
            if (!root.left && !root.right) return 1;
            let leftLeavesCount = this.countLeaves(root.left);
            let rightLeavesCount = this.countLeaves(root.right);
            return leftLeavesCount + rightLeavesCount;
        }

        searchBST(root, value) {
            if (!root || root.value === value) return root;
            if (value < root.value) {
                return this.searchBST(root.left, value);
            } else {
                return this.searchBST(root.right, value);
            }
        }

        invertTree(root) {
            if (!root) return null;
            let temp = root.left;
            root.left = this.invertTree(root.right);
            root.right = this.invertTree(temp);
            return root;
        }

        isBalanced(root) {
            function checkHeight(node) {
                debugger
                if (!node) return 0;
                let leftHeight = checkHeight(node.left);
                let rightHeight = checkHeight(node.right);
                if (leftHeight === -1 || rightHeight === -1 || Math.abs(leftHeight - rightHeight) > 1) {
                    return -1;
                }
                return 1 + Math.max(leftHeight, rightHeight);
            }

            return checkHeight(root) !== -1;
        }

        checkTreeIdentical(fRoot, sRoot) {
            if (!fRoot && !sRoot) return true;
            if (!fRoot || !sRoot) return false;

            let queue = [];
            let sQueue = [];
            queue.push(fRoot);
            sQueue.push(sRoot);

            while (queue.length && sQueue.length) {
                let current = queue.shift();
                let sCurrent = sQueue.shift();

                if (current.value !== sCurrent.value) {
                    return false;
                }

                if (current.left || sCurrent.left) {
                    if (!current.left || !sCurrent.left) return false;
                    queue.push(current.left);
                    sQueue.push(sCurrent.left);
                }

                if (current.right || sCurrent.right) {
                    if (!current.right || !sCurrent.right) return false;
                    queue.push(current.right);
                    sQueue.push(sCurrent.right);
                }
            }
            return queue.length === sQueue.length;
        }

        checkBstNew(root) {
            if (!root) return true;
            if (root.left && root.left.value >= root.value) return "Not a binary search tree";
            if (root.right && root.right.value <= root.value) return "Not a binary search tree";
            return this.checkBstNew(root.left) && this.checkBstNew(root.right)
        }

        checkDiameter(root) {
            let diameter = 0;

            // Helper function to calculate height and update diameter
            function height(node) {
                if (!node) return -1; // Base case: height of an empty tree is -1

                let leftHeight = height(node.left); // Height of left subtree
                let rightHeight = height(node.right); // Height of right subtree

                // Update the diameter: longest path through this node
                diameter = Math.max(diameter, leftHeight + rightHeight + 2);

                // Return the height of the current subtree
                return Math.max(leftHeight, rightHeight) + 1;
            }

            height(root); // Initiate the height calculation
            return diameter; // The diameter of the tree
        }

        sumOfAllNodes(root) {
            debugger
            if (!root) return 0;
            let leftTreeSum = this.sumOfAllNodes(root.left)
            let rightTreeSum = this.sumOfAllNodes(root.right)
            return root.value + leftTreeSum + rightTreeSum
        }

        mirrorTree(root) {
            if (!root) return 0;
            let temp = root.left
            root.left = this.mirrorTree(root.right)
            root.right = this.mirrorTree(temp)
            return root;
        }

        checkSymmetric(root) {
            // if (!root) return 0;
            // let leftSubTree = this.checkSymmetric(root.left)
            // let rightSubTree = this.checkSymmetric(root.right)
            // return root.value === rightSubTree?.value && this.checkSymmetric(leftSubTree) && this.checkSymmetric(rightSubTree);

            if (!root) return true;

            const isMirror = (t1, t2) => {
                debugger
                if (!t1 && !t2) return true; // both are null
                if (!t1 || !t2) return false; // one is null
                return (
                    t1.val === t2.val && // current node values match
                    isMirror(t1.left, t2.right) && // left of t1 == right of t2
                    isMirror(t1.right, t2.left)    // right of t1 == left of t2
                );
            };

            return isMirror(root.left, root.right);
        }

        fintkthLevelNode(root, k) {
            const result = [];

            function traverse(node, level) {
                // debugger
                if (!node) return;

                // If the current level doesn't have a list, create one
                if (result.length === level) {
                    result.push([]);
                }

                // Add the current node's value to its respective level
                result[level].push(node.value);

                // Recur for left and right children, with level incremented by 1
                traverse(node.left, level + 1);
                traverse(node.right, level + 1);
            }

            traverse(root, 0); // Start the recursion at level 0 with the root node
            return result[k]
        }

        rightSideView(root) {
            let result = [];

            const checkDepth = (node, level) => {
                debugger
                if (!node) return;

                if (level === result.length) {
                    result.push(node.value);
                }

                checkDepth(node.right, level + 1);
                checkDepth(node.left, level + 1);
            };

            checkDepth(root, 0);
            return result;
        };

        averageOfLevels(root) {
            let result = [];
            if (!root) return result;

            let queue = [root];

            while (queue.length > 0) {
                debugger
                let levelSize = queue.length;
                let levelSum = 0;

                for (let i = 0; i < levelSize; i++) {
                    let node = queue.shift();
                    levelSum += node.value;

                    if (node.left) queue.push(node.left);
                    if (node.right) queue.push(node.right);
                }

                result.push(levelSum / levelSize);
            }

            return result;
        };

        maxPathSum(root) {
            let maxSum = -Infinity;

            const dfs = (node) => {
                if (node === null) return 0;

                let leftMax = parseInt(Math.max(dfs(node.left), 0));
                let rightMax = parseInt(Math.max(dfs(node.right), 0));

                let currentMax = parseInt(node.value) + leftMax + rightMax;

                maxSum = Math.max(maxSum, currentMax);

                return node.val + Math.max(leftMax, rightMax);
            };


            dfs(root);
            return maxSum;
        }

        recoverTree(root) {
            let first = null;
            let second = null;
            let prev = new Node(-Infinity);

            const inorder = (node) => {
                debugger
                if (!node) return;

                inorder(node.left);

                if (prev.value > node.value) {
                    if (!first) {
                        first = prev;
                    }
                    second = node;
                }
                prev = node;

                inorder(node.right);
            };

            inorder(root);
            [first.value, second.value] = [second.value, first.value];
        }

        pathSum(root, targetSum) {
            let result = [];

            const dfs = (node, currentPath, currentSum) => {
                debugger
                if (node === null) return;

                // Add current node to the path
                currentPath.push(node.value);

                // Update current sum
                currentSum += node.value;

                // If leaf node and sum matches, add the path to result
                if (node.left === null && node.right === null && currentSum === targetSum) {
                    result.push([...currentPath]); // copy the path
                }

                // Explore left and right subtree
                dfs(node.left, currentPath, currentSum);
                dfs(node.right, currentPath, currentSum);

                // Backtrack: remove current node
                currentPath.pop();
            }

            dfs(root, [], 0);

            return result;
        };

        insertLevelOrder(values) {
            if (!values.length) return null;

            this.root = new Node(values[0]);
            let queue = [this.root];
            let i = 1;

            while (queue.length && i < values.length) {
                let current = queue.shift();

                if (values[i] !== null) {
                    current.left = new Node(values[i]);
                    queue.push(current.left);
                }
                i++;

                if (i < values.length && values[i] !== null) {
                    current.right = new Node(values[i]);
                    queue.push(current.right);
                }
                i++;
            }
        }

        printPreorder(node = this.root) {
            if (node === null) return;
            console.log(node.val);
            this.printPreorder(node.left);
            this.printPreorder(node.right);
        }

        levelOrder(root) {
            let result = [];

            function dfs(node, level) {
                debugger
                if (!node) return;

                if (result.length === level) {
                    result.push([]);
                }

                result[level].push(node.value);

                dfs(node.left, level + 1);
                dfs(node.right, level + 1);
            }

            dfs(root, 0);
            return result;
        };


    }



    let bst = new BSTree();
    // bst.root = new Node(1);
    // bst.root.left = new Node(3);
    // // bst.root.right = new Node(20);
    // // bst.root.right.left = new Node(15);
    // bst.root.left.right = new Node(2);
    // console.log(bst);


    let sbst = new BSTree();
    // bst.makeTree(70);
    // bst.makeTree(70);
    // bst.makeTree(400);
    // bst.makeTree(500);
    // bst.makeTree(600);

    // bst.insertLevelOrder([5, 4, 8, 11, null, 13, 4, 7, 2, null, null, 5, 1]);

    bst.makeTree(80);
    bst.makeTree(90);
    bst.makeTree(70);
    bst.makeTree(400);
    // bst.makeTree(500);
    // bst.makeTree(600);
    // bst.makeTree(700);
    bst.makeTree(50);
    bst.makeTree(60);
    bst.makeTree(40);

    // -------------------------

    sbst.makeTree(80);
    sbst.makeTree(90);
    sbst.makeTree(70);
    sbst.makeTree(50);
    sbst.makeTree(60);
    sbst.makeTree(40);
    // bst.makeTree(23);
    // bst.makeTree(2);
    // bst.preOrder(bst.root)
    // bst.inOrder(bst.root)
    // bst.postOrder(bst.root)
    // console.log(bst.minValue(bst.root))
    // console.log(bst.maxValue(bst.root))
    // bst.removeNode(5);
    // bst.bfsTraversing(bst.root)
    // console.log(bst.findHeight(bst.root))
    // console.log(bst.checkBst(bst.root))
    // console.log(bst.levelBasedLists(bst.root))
    // console.log(bst.countLeaves(bst.root))
    // console.log(bst.lowestCommonAncestor(bst.root))
    // console.log(bst.searchBST(bst.root, 70))
    // console.log(bst.invertTree(bst.root))
    // console.log(bst.isBalanced(bst.root))
    // console.log(bst.hasPathSum(bst.root, 390))
    // bst.checkTreeIdentical(bst.root, sbst.root)
    // const areIdentical = bst.checkTreeIdentical(bst.root, sbst.root);
    // console.log(areIdentical);
    // console.log(bst.checkBstNew(bst.root))
    // console.log(bst.checkDiameter(bst.root))
    // console.log(bst.sumOfAllNodes(bst.root))
    // console.log(bst.mirrorTree(bst.root))
    // console.log(bst.checkSymmetric(bst.root))
    // console.log(bst.fintkthLevelNode(bst.root, 2))
    // console.log(bst.averageOfLevels(bst.root))
    // console.log(bst.maxPathSum(bst.root))
    // console.log(bst.recoverTree(bst.root))
    // console.log(bst)
    // console.log(bst.pathSum(bst.root))
    // console.log(bst.levelOrder(bst.root))
    console.log(bst)
    // console.log(bst.deletenode(bst.root, 60))
    console.log(bst)
    // console.log(sbst, 'l')

    function getAllRotations(s) {
        const result = [];
        const n = s.length;

        function rotate(current, count) {
            debugger
            if (count === n) return; // base case: done all rotations

            result.push(current); // add current rotation

            // Rotate: move first character to the end
            let rotated = "";
            for (let i = 1; i < current.length; i++) {
                rotated += current[i];
            }
            rotated += current[0];

            rotate(rotated, count + 1); // recursive call
        }

        rotate(s, 0);
        return result;
    }

    // Test
    console.log(getAllRotations("abc"));
    // ✅ Output: ["abc", "bca", "cab"]


    return (
        <div>Tree</div>
    )
}



export default Tree;