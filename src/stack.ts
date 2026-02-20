export class Stack<T> {
	private data: T[] = [];

	get size(): number {
		return this.data.length;
	}

	push(value: T): void {
		this.data.push(value);
	}
	
	pop(): T {
		if (this.data.length === 0) throw new Error("pop from empty stack");
		return this.data.pop() as T;
	}

	peek(): T {
		if (this.data.length === 0) throw new Error("peek from empty stack");
		return this.data[this.data.length - 1] as T;
	}
}
