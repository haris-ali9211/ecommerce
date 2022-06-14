class Order {
    constructor(product_id, name, description, SKU, category_id, inventory_id, price, discount_id, created_at, deleted_at, modified_at) {
        this.product_id = product_id;
        this.name = name;
        this.description = description;
        this.SKU = SKU;
        this.category_id = category_id;
        this.inventory_id = inventory_id;
        this.price = price;
        this.discount_id = discount_id;
        this.created_at = created_at;
        this.deleted_at = deleted_at;
        this.modified_at = modified_at;
    }
}

module.exports = Order;