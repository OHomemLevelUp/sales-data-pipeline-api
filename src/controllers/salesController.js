const salesService = require("../services/salesService");

function getAllSales(req, res) {
    const sales = salesService.getAllSales();
    res.json(sales);
}

function getSaleById(req, res) {
    const id = parseInt(req.params.id);

    const sale = salesService.getSaleById(id);

    if (!sale) {
        return res.status(404).json({
            error: "Sale not found"
        });
    }

    res.json(sale);
}

function createSale(req, res) {
    const { product, category, quantity, price } = req.body;

    if (!product || !category || !quantity || !price) {
        return res.status(400).json({
            error: "All fields are required: product, category, quantity, price"
        });
    }

    const newSale = salesService.createSale({
        product,
        category,
        quantity,
        price
    });

    res.status(201).json({
        message: "Sale added successfully",
        sale: newSale
    });
}

function updateSale(req, res) {
    const id = parseInt(req.params.id);
    const { product, category, quantity, price } = req.body;

    if (!product || !category || !quantity || !price) {
        return res.status(400).json({
            error: "All fields are required: product, category, quantity, price"
        });
    }

    const updatedSale = salesService.updateSale(id, {
        product,
        category,
        quantity,
        price
    });

    if (!updatedSale) {
        return res.status(404).json({
            error: "Sale not found"
        });
    }

    res.json({
        message: "Sale updated successfully",
        sale: updatedSale
    });
}

function deleteSale(req, res) {
    const id = parseInt(req.params.id);

    const deletedSale = salesService.deleteSale(id);

    if (!deletedSale) {
        return res.status(404).json({
            error: "Sale not found"
        });
    }

    res.json({
        message: "Sale deleted successfully",
        sale: deletedSale
    });
}

module.exports = {
    getAllSales,
    getSaleById,
    createSale,
    updateSale,
    deleteSale
};