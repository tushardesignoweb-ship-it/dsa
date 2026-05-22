import React from 'react'

const TreePractice = () => {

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

        findHeight(root) {
            debugger
            if (root === null) return -1;
            let left = this.findHeight(root.left)
            let right = this.findHeight(root.right)
            let finalheight = Math.max(left, right) + 1
            return finalheight;
        }

        countNodes(root) {
            debugger
            if (!root) return 0;
            let leftNodes = this.countNodes(root.left);
            let rightNodes = this.countNodes(root.right);
            return leftNodes + rightNodes + 1;
        }

        countLeafNodes(root) {
            if (!root) return 0;
            if (!root.left && !root.right) return 1

            let leftLeafNodes = this.countLeafNodes(root.left);
            let rightLeafNodes = this.countLeafNodes(root.right);

            return leftLeafNodes + rightLeafNodes;
        }

        checkDepth(root) {
            if (!root) return 0;
            let leftDepth = this.checkDepth(root.left);
            let rightDepth = this.checkDepth(root.right);

            return 1 + Math.max(leftDepth, rightDepth);
        }

        sumOfAllNodes(root) {
            let totalSum = 0;
            if (!root) return 0;
            let leftDepth = this.sumOfAllNodes(root.left);
            let rightDepth = this.sumOfAllNodes(root.right);
            return leftDepth + rightDepth + root.value;
        }

        checkDiamter(root) {
            const findHeight = (root) => {
                if (!root) return 0;
                let leftHeight = findHeight(root.left);
                let rightHeight = findHeight(root.right);
                let finalheight = Math.max(leftHeight, rightHeight) + 1;
                return finalheight;
            }

            const leftHeight = findHeight(root.left);
            const rightHeight = findHeight(root.right);

            return leftHeight + rightHeight;
        }

        checkBalancedTree(root) {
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

        isValidBST(root) {
            let prev = null; // to store previous value during inorder traversal
            let isValid = true;
            
            function checkBst(node) {
                debugger
                if (!node || !isValid) return;

                // Traverse left subtree
                checkBst(node.left);

                // Check current node
                if (prev !== null && node.val <= prev) {
                    isValid = false;
                    return;
                }
                prev = node.value; // update prev

                // Traverse right subtree
                checkBst(node.right);
            }

            checkBst(root);
            return isValid;
        };


    }



    let bst = new BSTree();
    let sbst = new BSTree();

    // bst.insertLevelOrder([5, 4, 8, 11, null, 13, 4, 7, 2, null, null, 5, 1]);

    bst.makeTree(80);
    bst.makeTree(90);
    bst.makeTree(70);
    bst.makeTree(400);
    bst.makeTree(500);
    bst.makeTree(600);

    // -------------------------

    // sbst.makeTree(80);
    // sbst.makeTree(90);
    // sbst.makeTree(70);
    // sbst.makeTree(50);
    // sbst.makeTree(60);
    // sbst.makeTree(40);

    // console.log(bst.findHeight(bst.root));
    // console.log(bst.countNodes(bst.root));
    // console.log(bst.countLeafNodes(bst.root));
    // console.log(bst.sumOfAllNodes(bst.root));
    console.log(bst.checkBalancedTree(bst.root));
    // console.log(bst.sumOfAllNodes(bst.root));

    console.log(bst.isValidBST(bst.root));  
    // console.log(sbst, 'l')

    return (
        <div>TreePractice</div>
    )
}

export default TreePractice;