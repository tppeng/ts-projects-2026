export class DynamicArray {
    data;
    _size;
    constructor(initialCapacity = 4) {
        if (initialCapacity < 1)
            throw new Error("initialCapacity must be >= 1");
        this.data = new Array(initialCapacity);
        this._size = 0;
    }
    get size() {
        return this._size;
    }
    get capacity() {
        return this.data.length;
    }
    append(value) {
        if (this._size === this.capacity)
            this.resize(this.capacity * 2);
        this.data[this._size] = value;
        this._size += 1;
    }
    get(index) {
        this.checkIndex(index);
        return this.data[index];
    }
    set(index, value) {
        this.checkIndex(index);
        this.data[index] = value;
    }
    checkIndex(index) {
        if (index < 0 || index >= this._size)
            throw new RangeError("index out of range");
    }
    resize(newCapacity) {
        const next = new Array(newCapacity);
        for (let i = 0; i < this._size; i++)
            next[i] = this.data[i];
        this.data = next;
    }
}
//# sourceMappingURL=dynamicArray.js.map