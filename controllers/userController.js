const User = require("../models/users");

exports.createUser = async (req, res) => {
    try {
        const user = await User.create(req.body);
        return res.status(201).json(user);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
};

exports.home = (req, res) => {
    res.render("pages/home");
}