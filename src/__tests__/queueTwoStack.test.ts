import { describe, it, expect } from "vitest";
import { QueueTwoStack } from "../queueTwoStack.js";

describe("QueueTwoStack", () => {
	it("enqueue/dequeue is FIFO", () => {
		const q = new QueueTwoStack<number>();
		q.enqueue(1);
		q.enqueue(2);
		q.enqueue(3);

		expect(q.size).toBe(3);
		expect(q.dequeue()).toBe(1);
		expect(q.dequeue()).toBe(2);
		expect(q.dequeue()).toBe(3);
		expect(q.size).toBe(0);
	});

	it("peek does not remove", () => {
		const q = new QueueTwoStack<string>();
		q.enqueue("a");
		q.enqueue("b");

		expect(q.peek()).toBe("a");
		expect(q.size).toBe(2);
		expect(q.dequeue()).toBe("a");
		expect(q.peek()).toBe("b");
		expect(q.size).toBe(1);
	});

	it("dequeue/peek on empty throws", ()=> {
		const q = new QueueTwoStack<number>();
		expect(() => q.dequeue()).toThrow();
		expect(() => q.peek()).toThrow();
	});
	
	it("interleaved operations", () => {
		const q = new QueueTwoStack<number>();
		q.enqueue(1);
		q.enqueue(2);
		expect(q.dequeue()).toBe(1);
		q.enqueue(3);
		expect(q.dequeue()).toBe(2);
		expect(q.dequeue()).toBe(3);
	});
});
