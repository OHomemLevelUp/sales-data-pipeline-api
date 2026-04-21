const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/sales.json");

function getSales() {
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data);
}

function saveSales(sales) {
    fs.writeFileSync(filePath, JSON.stringify(sales, null, 2));
}

function getAllSales() {
    return getSales();
}

function getSaleById(id) {
    const sales = getSales();
    return sales.find(s => s.id === id);
}

function createSale({ product, category, quantity, price }) {
    const sales = getSales();

    const newSale = {
        id: sales.length > 0 ? sales[sales.length - 1].id + 1 : 1,
        product,
        category,
        quantity,
        price
    };

    sales.push(newSale);
    saveSales(sales);

    return newSale;
}

function updateSale(id, { product, category, quantity, price }) {
    const sales = getSales();

    const index = sales.findIndex(s => s.id === id);

    if (index === -1) return null;

    const updatedSale = {
        id,
        product,
        category,
        quantity,
        price
    };

    sales[index] = updatedSale;
    saveSales(sales);

    return updatedSale;
}

function deleteSale(id) {
    const sales = getSales();

    const index = sales.findIndex(s => s.id === id);

    if (index === -1) return null;

    const deleted = sales.splice(index, 1);
    saveSales(sales);

    return deleted[0];
}

module.exports = {
    getAllSales,
    getSaleById,
    createSale,
    updateSale,
    deleteSale
};