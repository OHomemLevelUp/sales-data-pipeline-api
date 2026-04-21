const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/sales.json");

function getSales() {
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data);
}

function getSummary() {
    const sales = getSales();

    const totalSales = sales.length;

    const totalRevenue = sales.reduce((sum, sale) => {
        return sum + (sale.quantity * sale.price);
    }, 0);

    const averageTicket = totalSales > 0
        ? totalRevenue / totalSales
        : 0;

    return {
        totalSales,
        totalRevenue,
        averageTicket
    };
}

function getSalesByCategory() {
    const sales = getSales();

    const summaryByCategory = {};

    sales.forEach((sale) => {
        const revenue = sale.quantity * sale.price;

        if (summaryByCategory[sale.category]) {
            summaryByCategory[sale.category] += revenue;
        } else {
            summaryByCategory[sale.category] = revenue;
        }
    });

    return summaryByCategory;
}

module.exports = {
    getSummary,
    getSalesByCategory
};