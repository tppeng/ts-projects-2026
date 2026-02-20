import { describe, it, expect } from "vitest";
import { Stack } from "../stack.js";

describe("Stack", () => {
	it("push/pop is LIFO", () => {
		const s = new Stack<number>();
		s.push(1);
		s.push(2);
		s.push(3);
		expect(s.size).toBe(3);
		expect(s.pop()).toBe(3);
		expect(s.pop()).toBe(2);
		expect(s.pop()).toBe(1);
		expect(s.size).toBe(0);
	});

	it("peek does not remove", () => {
		const s = new Stack<string>();
		s.push("a");
		s.push("b");
		
		expect(s.peek()).toBe("b");
		expect(s.size).toBe(2);
		expect(s.pop()).toBe("b");
		expect(s.size).toBe(1);
	});

	it("pop/peek on empty throws", () => {
		const s = new Stack<number>();
		expect(() => s.pop()).toThrow();
		expect(() => s.peek()).toThrow();
	});
});
