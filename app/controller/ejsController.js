const Product = require("../model/Product");
const Category = require("../model/Category");

class ejsController {
  async home(req, res) {
    const categories = await Category.find({ isDeleted: false });
    const products = await Product.find({ isDeleted: false }).populate(
      "category"
    );
    res.render("ejs/index", { products, categories });
  }

  async productDetail(req, res) {
    const product = await Product.findById(req.params.id).populate("category");
    res.render("ejs/product-detail", { product });
  }
}

module.exports = new ejsController();
