export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

export function swap<T>(arr: T[], i: number, j: number): T[] {
  const clone = [...arr];
  const temp = clone[i];
  clone[i] = clone[j];
  clone[j] = temp;
  return clone;
}

export function stableSort<T>(arr: T[], compareFn: (a: T, b: T) => number): T[] {
  return arr
    .map((v, i) => ({ v, i }))
    .sort((a, b) => {
      const res = compareFn(a.v, b.v);
      return res === 0 ? a.i - b.i : res;
    })
    .map((obj) => obj.v);
}

export function cloneArray<T>(arr: T[]): T[] {
  return arr.slice();
}

export class Queue<T> {
  private items: T[] = [];
  enqueue(item: T): void {
    this.items.push(item);
  }
  dequeue(): T | undefined {
    return this.items.shift();
  }
  peek(): T | undefined {
    return this.items[0];
  }
  isEmpty(): boolean {
    return this.items.length === 0;
  }
  clear(): void {
    this.items = [];
  }
  get size(): number {
    return this.items.length;
  }
  toArray(): T[] {
    return [...this.items];
  }
}

export class PriorityQueue<T> {
  private items: T[] = [];
  constructor(private comparator: (a: T, b: T) => number) {}

  enqueue(item: T): void {
    this.items.push(item);
    this.items.sort(this.comparator);
  }

  dequeue(): T | undefined {
    return this.items.shift();
  }

  peek(): T | undefined {
    return this.items[0];
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  clear(): void {
    this.items = [];
  }

  get size(): number {
    return this.items.length;
  }

  toArray(): T[] {
    return [...this.items];
  }
}
