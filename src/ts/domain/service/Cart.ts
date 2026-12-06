import Buyable from '../Buyable';

export default class Cart {
    private _items: Buyable[] = [];

    add(item: Buyable): void {
        this._items.push(item);
    }

    get items(): Buyable[] {
        return [...this._items];
    }

    get totalCost(): number {
        return this._items.reduce((sum, item) => sum + item.price, 0);
    }

    totalCostDiscount(discount: number): number {
        if (discount < 0 || discount > 100) {
            throw new Error('Discount must be between 0 and 100');
        }
        if (discount === 0) {
            return this.totalCost;
        }
        return this.totalCost * (100 - discount) / 100;
    }

    deleteItem(id: number): void {
        this._items = this._items.filter(item => item.id !== id);
    }
}