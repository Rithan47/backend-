const Product = require('../models/Product');

exports.addProduct = async (req, res) => {

    try {

        const product = new Product({

            name: req.body.name,

            price: req.body.price,

            category: req.body.category

        });

        await product.save();

        res.json(product);

    } catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

};


exports.getProducts = async (req, res) => {

    try {

        const products = await Product.find();

        res.json(products);

    } catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

};

exports.updateProduct = async (req, res) => {

    try {

        const product = await Product.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new: true
            }

        );

        res.json(product);

    } catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

};

exports.deleteProduct = async (req, res) => {

    try {

        await Product.findByIdAndDelete(
            req.params.id
        );

        res.json({

            message: 'Deleted Successfully'

        });

    } catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

};