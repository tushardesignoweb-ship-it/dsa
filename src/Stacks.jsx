import React from 'react'

const Stacks = () => {

    class Stack {
        constructor() {
            this.items = [];
        }

        // Push element onto the stack
        push(element) {
            this.items.push(element);
        }

        // Pop element from the top
        pop() {
            if (this.isEmpty()) {
                return "Stack is empty";
            }
            return this.items.pop();
        }

        // Peek top element without removing
        peek() {
            if (this.isEmpty()) {
                return "Stack is empty";
            }
            return this.items[this.items.length - 1];
        }

        // Check if the stack is empty
        isEmpty() {
            return this.items.length === 0;
        }

        // Return the size of the stack
        size() {
            return this.items.length;
        }

        // Clear the stack
        clear() {
            this.items = [];
        }

        // Print the stack
        print() {
            console.log(this.items.join(" "));
        }
    }

    const stack = new Stack();

    stack.push(10);
    stack.push(20);
    stack.push(30);
    stack.pop()
    //   console.log("Top:", stack); 


    // QUEUE

    class Queue {
        constructor() {
            this.items = [];
        }

        // Add an element to the end
        enqueue(element) {
            this.items.push(element);
        }

        // Remove an element from the front
        dequeue() {
            if (this.isEmpty()) {
                return "Queue is empty";
            }
            return this.items.shift();
        }

        // Peek at the front element
        peek() {
            if (this.isEmpty()) {
                return "Queue is empty";
            }
            return this.items[0];
        }

        // Check if the queue is empty
        isEmpty() {
            return this.items.length === 0;
        }

        // Get the size of the queue
        size() {
            return this.items.length;
        }

        // Print the queue
        print() {
            console.log(this.items.join(" <- "));
        }

        // Clear the queue
        clear() {
            this.items = [];
        }
    }

    const queue = new Queue();

    queue.enqueue("A");
    queue.enqueue("B");
    queue.enqueue("C");

    // console.log("Front:", queue.peek()); // A

    // queue.dequeue(); // removes A
    // queue.print();   // B <- C

    // console.log("Is Empty:", queue.isEmpty()); // false
    // console.log("Size:", queue.size());        // 2



    class MinStack {
        constructor() {
            this.mainStack = [];
            this.minStack = [];
        }

        push(val) {
            this.mainStack.push(val);
            if (
                this.minStack.length === 0 ||
                val <= this.minStack[this.minStack.length - 1]
            ) {
                this.minStack.push(val);
            } else {
                // Repeat top of minStack to maintain size parity
                this.minStack.push(this.minStack[this.minStack.length - 1]);
            }
        }

        pop() {
            if (this.mainStack.length === 0) return;
            this.mainStack.pop();
            this.minStack.pop();
        }

        top() {
            return this.mainStack[this.mainStack.length - 1];
        }

        getMin() {
            return this.minStack[this.minStack.length - 1];
        }
    }

    const minStack = new MinStack();
    minStack.push(-2);
    minStack.push(0);
    minStack.push(-3);
    console.log(minStack);
    console.log(minStack.getMin()); // ➝ -3
    minStack.pop();
    console.log(minStack.top());    // ➝ 0
    console.log(minStack.getMin()); // ➝ -2



    return (
        <div>Stacks</div>
    )
}

export default Stacks;