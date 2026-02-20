import { Stack } from "./stack.js";

export class QueueTwoStack<T> {
	private inStack = new Stack<T>();
	private outStack = new Stack<T>();

	get size(): numnber {
		return this.inStack.size + this.outStack.size;
	}

	enqueue(value: T): void {
		this.inStack.push(value);
	}

	private moveInToOut(): void {
		while (this.inStack.size > 0) {
			this.outStack.push(this.inStack.pop());
		}
	}

	dequeue(): T {
		if (this.outStack.size === 0) this.moveInToOut();
		if (this.outStack.size === 0) throw new Error ("dequeue from empty queue");
		return this.outStack.pop();
	}

	peek(): T {
		if (this.outStack.size === 0) this.moveInToOut();
		if (this.outStack.size === 0) throw new Error("peek from empty queue");
		return this.outStack.peek();
	}
}
