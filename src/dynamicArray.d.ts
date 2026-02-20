export declare class DynamicArray<T> {
    private data;
    private _size;
    constructor(initialCapacity?: number);
    get size(): number;
    get capacity(): number;
    append(value: T): void;
    get(index: number): T;
    set(index: number, value: T): void;
    private checkIndex;
    private resize;
}
//# sourceMappingURL=dynamicArray.d.ts.map