
const db = require('../models');
const Country = db.Country;

exports.create = async (req, res) => {
  try {
    const country = await Country.create(req.body);
    res.status(201).send(country);
  } catch (error) {
    res.status(500).send({ message: error.message || "Error creating country." });
  }
};

exports.findAll = async (req, res) => {
  try {
    const countries = await Country.findAll();
    res.send(countries);
  } catch (error) {
    res.status(500).send({ message: error.message || "Error retrieving countries." });
  }
};

exports.findOne = async (req, res) => {
  try {
    const country = await Country.findByPk(req.params.id);
    if (country) {
      res.send(country);
    } else {
      res.status(404).send({ message: "Country not found." });
    }
  } catch (error) {
    res.status(500).send({ message: error.message || "Error retrieving country." });
  }
};

exports.update = async (req, res) => {
  try {
    const [updated] = await Country.update(req.body, { where: { id: req.params.id } });
    if (updated) {
      const updatedCountry = await Country.findByPk(req.params.id);
      res.send(updatedCountry);
    } else {
      res.status(404).send({ message: "Country not found." });
    }
  } catch (error) {
    res.status(500).send({ message: error.message || "Error updating country." });
  }
};

exports.delete = async (req, res) => {
  try {
    const deleted = await Country.destroy({ where: { id: req.params.id } });
    if (deleted) {
      res.status(204).send();
    } else {
      res.status(404).send({ message: "Country not found." });
    }
  } catch (error) {
    res.status(500).send({ message: error.message || "Error deleting country." });
  }
};
