const Category = require("../model/Category");
const Product = require("../model/Product");
const fs = require("fs");
const path = require("path");
const categoryVal = require("../validations/categoryValidation");
const productVal = require("../validations/productValidation");

class AdminController {
  async dashboard(req, res) {
    const totalProducts = await Product.countDocuments({ isDeleted: false });
    const totalCategories = await Category.countDocuments({ isDeleted: false });
    res.render("admin/dashboard", { totalProducts, totalCategories });
  }

  async categories(req, res) {
    const categories = await Category.find({ isDeleted: false });
    res.render("admin/categories", { categories });
  }

  async addCategory(req, res) {
    const { error } = categoryVal.validate(req.body);
    if (error) {
      req.flash("error", error.details[0].message);
      return res.redirect("/admin/categories");
    }
    await Category.create(req.body);
    req.flash("success", "Category Added Successfully");
    res.redirect("/admin/categories");
  }

  async deleteCategory(req, res) {
    await Category.findByIdAndUpdate(req.params.id, { isDeleted: true });
    req.flash("success", "Category Deleted");
    res.redirect("/admin/categories");
  }

  async products(req, res) {
    const products = await Product.find({ isDeleted: false }).populate(
      "category"
    );
    const categories = await Category.find({ isDeleted: false });
    res.render("admin/products", { products, categories });
  }

  async addProduct(req, res) {
    const { error } = productVal.validate(req.body);
    if (error) {
      req.flash("error", error.details[0].message);
      return res.redirect("/admin/products");
    }
    await Product.create({ ...req.body, image: req.file.filename });
    req.flash("success", "Product Added Successfully");
    res.redirect("/admin/products");
  }
  async editProductForm(req, res) {
    try {
      const product = await Product.findById(req.params.id);
      const categories = await Category.find({ isDeleted: false });

      if (!product) {
        req.flash("error", "Product not found");
        return res.redirect("/admin/products");
      }

      res.render("admin/edit-product", { product, categories });
    } catch (error) {
      req.flash("error", "Error loading product");
      res.redirect("/admin/products");
    }
  }
  async updateProduct(req, res) {
    try {
      const product = await Product.findById(req.params.id);

      if (!product) {
        req.flash("error", "Product not found");
        return res.redirect("/admin/products");
      }

      const { error } = productVal.validate(req.body);
      if (error) {
        req.flash("error", error.details[0].message);
        return res.redirect(`/admin/products/edit/${req.params.id}`);
      }

      product.name = req.body.name;
      product.category = req.body.category;
      product.description = req.body.description;

      if (req.file) {
        if (product.image) {
          const oldImagePath = path.join(
            __dirname,
            "../../uploads",
            product.image
          );
          if (fs.existsSync(oldImagePath)) {
            fs.unlinkSync(oldImagePath);
          }
        }
        product.image = req.file.filename;
      }
      await product.save();
      req.flash("success", "Product updated successfully");
      res.redirect("/admin/products");
    } catch (error) {
      req.flash("error", "Error updating product");
      res.redirect(`/admin/products/edit/${req.params.id}`);
    }
  }

  async deleteProduct(req, res) {
    const product = await Product.findById(req.params.id);
    if (product.image) {
      fs.unlinkSync(path.join("uploads", product.image));
    }
    product.isDeleted = true;
    await product.save();
    req.flash("success", "Product Deleted");
    res.redirect("/admin/products");
  }
}

module.exports = new AdminController();
