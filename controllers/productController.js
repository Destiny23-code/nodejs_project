const Product = require('../models/Product');
const Supplier = require('../models/Supplier');

exports.index = async (req, res) => {
  const products = await Product.find();
  res.render('products/index', { products });
};

exports.createForm = (req, res) => {
  res.render('products/form', { product: {} });
};

exports.create = async (req, res) => {
  await Product.create(req.body);
  res.redirect('/products');
};

exports.editForm = async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.render('products/form', { product });
};

exports.update = async (req, res) => {
  await Product.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/products');
};

exports.delete = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.redirect('/products');
};

exports.index = async (req, res) => {
  const { search, supplier } = req.query;

  let query = {};
  if (search) query.name = { $regex: search, $options: 'i' };
  if (supplier) query.supplierId = supplier;

  const products = await Product.find(query).populate('supplierId');
  const suppliers = await Supplier.find();

  res.render('products/index', { products, suppliers, selectedSupplier: supplier || '', search });
};
exports.createForm = async (req, res) => {
  const suppliers = await Supplier.find();
  res.render('products/form', { product: {}, suppliers });
};

exports.editForm = async (req, res) => {
  const product = await Product.findById(req.params.id);
  const suppliers = await Supplier.find();
  res.render('products/form', { product, suppliers });
};
