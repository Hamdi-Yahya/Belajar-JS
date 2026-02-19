class Stack {
    constructor() {
        this.data = []; 
    }

    // Tambah elemen (push)
    push(element) {
        this.data.push(element);
    }

    // Hapus elemen teratas (pop)
    pop() {
        if (this.isEmpty()) {
            return "Stack kosong!";
        }
        return this.data.pop();
    }

    // Cek apakah kosong
    isEmpty() {
        return this.data.length === 0;
    }

    // Tampilkan isi stack
    printStack() {
        console.log("Isi Stack:", this.data.join(" | "));
    }
}

let stack = new Stack();
stack.push("X");
stack.push("Y");
stack.push("Z");
stack.printStack();   // Output: Isi Stack: X | Y | Z

console.log("Pop elemen:", stack.pop());      // Output: Z
stack.printStack();                           // Output: Isi Stack: X | Y
