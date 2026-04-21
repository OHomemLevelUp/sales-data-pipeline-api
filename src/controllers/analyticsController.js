const analyticsService = require("../services/analyticsService");

function getSummary(req, res) {
    const summary = analyticsService.getSummary();
    res.json(summary);
}

function getSalesByCategory(req, res) {
    const summaryByCategory = analyticsService.getSalesByCategory();
    res.json(summaryByCategory);
}

module.exports = {
    getSummary,
    getSalesByCategory
};