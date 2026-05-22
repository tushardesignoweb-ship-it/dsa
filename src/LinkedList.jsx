import React, { useState } from 'react';

class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
        this.prev = null; // added prev pointer
    }
}

class SimpleLinkedList {
    constructor() {
        this.head = null;
    }

    insert(data) {
        const newNode = new Node(data);
        if (!this.head) {
            this.head = newNode;
            return;
        }

        let current = this.head;
        while (current.next) {
            current = current.next;
        }

        current.next = newNode;
        newNode.prev = current; // link back to the previous node
    }

    toArray() {
        const result = [];
        let current = this.head;
        while (current) {
            result.push(current.data);
            current = current.next;
        }
        return result;
    }

    insertStart(data) {
        const newNode = new Node(data)
        if (!this.head) {
            this.head = newNode;
            return;
        }
        newNode.next = this.head;
        this.head.prev = newNode;
        this.head = newNode;
    }

    insertAtPos(pos, data) {
        const newNode = new Node(data)
        if (!this.head) {
            this.head = newNode;
            return;
        }

        let counter = 1
        let current = this.head;
        let prev = null
        while (counter < pos) {
            prev = current;
            current = current.next
            counter++;
        }

        prev.next = newNode
        newNode.next = current;
        newNode.prev = prev
    }

    deleteNode(pos) {
        let counter = 1
        let current = this.head
        let prev = null;
        if (pos === 1) {
            this.head = current.next;
            if (this.head) {
                this.head.prev = null;
            }
            return;
        }
        while (counter < pos && current) {
            prev = current;
            current = current.next;
            counter++
        }
        prev.next = current.next;
        if (current.next) {
            current.next.prev = prev
        }
    }

    reverse() {
        let current = this.head;
        let temp = null;

        while (current !== null) {

            // Swap next and prev
            temp = current.prev;
            current.prev = current.next;
            current.next = temp;

            // Move to the next node in the original order
            current = current.prev;
        }

        // After the loop, temp will be at the old head’s prev,
        // which is the new head.
        if (temp !== null) {
            this.head = temp.prev;
        }

    }

    length() {
        let counter = 1
        let current = this.head

        while (current.next) {
            current = current.next
            counter++
        }
        // console.log(counter);

        return counter;
    }

    findMiddle() {
        let length = this.length()

        let current = this.head;
        let counter = 1

        while (counter < Math.ceil(length / 2)) {
            counter++
            current = current.next
        }
        console.log(current)
    }

    hasCycle() {
        let slow = this.head;
        let fast = this.head;

        while (fast !== null && fast.next !== null) {
            slow = slow.next;         // move one step
            fast = fast.next.next;    // move two steps

            if (slow === fast) {
                console.log(true);
                return true; // Cycle detected
            }
        }
        console.log(false);
        return false; // No cycle
    }

    mergedLinkedList(secondList) {
        const dummy = new Node(); // Create a dummy node to simplify merging
        let current = dummy;
        let l1 = this.head;
        let l2 = secondList.head;

        // Traverse both lists and merge by comparing nodes
        while (l1 !== null && l2 !== null) {
            // debugger
            if (l1.data <= l2.data) {
                current.next = l1;
                l1.prev = current;
                l1 = l1.next;
            } else {
                current.next = l2;
                l2.prev = current;
                l2 = l2.next;
            }
            current = current.next;
        }

        // Attach the remaining elements of l1 or l2
        if (l1 !== null) {
            current.next = l1;
            l1.prev = current;
        } else {
            current.next = l2;
            if (l2 !== null) {
                l2.prev = current;
            }
        }

        // Update the head of the current list and fix prev of the new head
        this.head = dummy.next;
        if (this.head) {
            this.head.prev = null;
        }
    }

    checkPalindrom() {
        let length = this.length();
        let current = this.head
        let firstNode = this.head
        let lastNode = null

        while (current.next) {
            lastNode = current.next
            current = current.next;
        }

        let counter = 1
        while (counter < Math.ceil(length / 2)) {
            if (firstNode.data !== lastNode.data) {
                return false;
            }
            firstNode = firstNode.next
            lastNode = lastNode.prev

            counter++
        }

        return true;

    }

    nthNodeFromEnd(n) {
        let length = this.length();
        let current = this.head;

        let end = length - n

        let counter = 0;
        while (counter < end) {
            counter++
            current = current.next
        }

        console.log(current)

    }
}

// const p1 = {
//     xp1: "I am inside p1",
//   };

//   const p2 = Object.create(p1)

// console.log(p2);


// const p1Proxy = new Proxy(p1, {
//     get(target, prop) {
//         return false;
//     },
//     set(target, prop, value) {
//         if (!(prop in target)) throw new Error(`${prop} does not exists`);
//         switch (prop) {
//             case 'fname':
//             case 'lname':
//                 if (typeof value !== 'string')
//                     throw new Error(`${prop} must be a string`);
//                 break;
//             case 'age':
//                 if (typeof value !== 'number')
//                     throw new Error(`${prop} must be a number`);
//                 if (value <= 0) throw new Error(`${prop} must be > zero`);
//                 H
//                 target[prop] = value;
//                 I
//         },
//     });





// const user = {};

// Object.defineProperty(user, "name", {
//   value: "Alice",
//   writable: false,
//   configurable: false, // can't be deleted
// });

// delete user.name; // ❌ won't delete
// user.name = "Bob"; // ❌ won't update

// console.log(user.name); // Alice




const l = new SimpleLinkedList()
const newl = new SimpleLinkedList()
l.insert(1)
l.insert(2)
l.insert(4)
newl.insert(1)
newl.insert(3)
newl.insert(4)
// l.reverse()
// l.insertStart(39)
// l.insertAtPos(2, 42)
// l.deleteNode(4)
// l.length()
// l.findMiddle()
// l.hasCycle()
// l.checkPalindrom()
// l.nthNodeFromEnd(3)
l.mergedLinkedList(newl)

console.log(l)

const LinkedList = () => {
    const [list] = useState(new SimpleLinkedList());
    const [input, setInput] = useState('');
    const [items, setItems] = useState([]);

    const handleAdd = () => {
        if (input.trim() === '') return;
        list.insert(input);
        setItems(list.toArray());
        setInput('');
    };




    return (
        <div className="p-4 max-w-md mx-auto bg-white shadow rounded">
            <h2 className="text-xl font-semibold mb-4">Linked List Visualizer</h2>
            <div className="flex mb-4">
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="border p-2 flex-1 rounded-l"
                    placeholder="Enter value"
                />
                <button
                    onClick={handleAdd}
                    className="bg-blue-500 text-white px-4 rounded-r hover:bg-blue-600"
                >
                    Add Node
                </button>
            </div>
            <div className="flex items-center space-x-2">
                {items.map((item, index) => (
                    <div key={index} className="flex items-center">
                        <div className="px-3 py-1 bg-gray-200 rounded">{item}</div>
                        {index !== items.length - 1 && <span>→</span>}
                    </div>
                ))}
                {items.length === 0 && <p>No nodes yet</p>}
            </div>
        </div>
    );
};

export default LinkedList;
