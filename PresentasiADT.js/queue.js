class Queue {
    constructor() {
        this.items = [];
    }

    enqueue(element) {
        this.items.push(element);
    }

    dequeue() {
        if (this.isEmpty()) {
            return "Queue kosong!";
        }
        return this.items.shift();
    }

    front() {
        if (this.isEmpty()) {
            return "Queue kosong!";
        }
        return this.items[0];
    }

    isEmpty() {
        return this.items.length === 0;
    }

    printQueue() {
        console.log(this.items.join(" -> "));
    }
}

let queue = new Queue();
queue.enqueue("A");
queue.enqueue("B");
queue.enqueue("C");
queue.printQueue();
console.log("Elemen depan:", queue.front());
console.log("Dequeue:", queue.dequeue());
queue.printQueue();
