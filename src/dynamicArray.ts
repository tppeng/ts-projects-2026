export class DynamicArray<T> {
	private data: (T | undefined)[];
	private _size: number;

	constructor(initialCapacity: number = 4) {
			if (initialCapacity < 1) throw new Error("initialCapacity must be >= 1");
			this.data = new Array<T | undefined>(initialCapacity);
			this._size = 0;
	}

	get size(): number {
		return this._size;
	}

	get capacity(): number {
		return this.data.length;
	}

	append(value: T): void {
		if (this._size === this.capacity) this.resize(this.capacity * 2);
		this.data[this._size] = value;
		this._size += 1;
	}

	get(index: number): T {
		this.checkIndex(index);
		return this.data[index] as T;
	}

	set(index: number, value: T): void {
		this.checkIndex(index);
		this.data[index] = value;
	}

	private checkIndex(index: number): void {
		if (index < 0 || index >= this._size) throw new RangeError("index out of range");
	}

	private resize(newCapacity: number): void{
		const next = new Array<T | undefined>(newCapacity);
		for (let i = 0; i < this._size; i++) next[i] = this.data[i];
		this.data = next;
	}
}
