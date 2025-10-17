
const db = require('../models');
const Municipality = db.Municipality;

exports.create = async (req, res) => {
  try {
    const municipality = await Municipality.create(req.body);
    res.status(201).send(municipality);
  } catch (error) {
    res.status(500).send({ message: error.message || "Error creating municipality." });
  }
};

exports.findAll = async (req, res) => {
  try {
    const municipalities = await Municipality.findAll({ include: { model: db.Department, as: 'department', include: ['country'] } });
    res.send(municipalities);
  } catch (error) {
    res.status(500).send({ message: error.message || "Error retrieving municipalities." });
  }
};

exports.findOne = async (req, res) => {
  try {
    const municipality = await Municipality.findByPk(req.params.id, { include: { model: db.Department, as: 'department', include: ['country'] } });
    if (municipality) {
      res.send(municipality);
    } else {
      res.status(404).send({ message: "Municipality not found." });
    }
  } catch (error) {
    res.status(500).send({ message: error.message || "Error retrieving municipality." });
  }
};

exports.update = async (req, res) => {
  try {
    const [updated] = await Municipality.update(req.body, { where: { id: req.params.id } });
    if (updated) {
      const updatedMunicipality = await Municipality.findByPk(req.params.id);
      res.send(updatedMunicipality);
    } else {
      res.status(404).send({ message: "Municipality not found." });
    }
  } catch (error) {
    res.status(500).send({ message: error.message || "Error updating municipality." });
  }
};

exports.delete = async (req, res) => {
  try {
    const deleted = await Municipality.destroy({ where: { id: req.params.id } });
    if (deleted) {
      res.status(204).send();
    } else {
      res.status(404).send({ message: "Municipality not found." });
    }
  } catch (error) {
    res.status(500).send({ message: error.message || "Error deleting municipality." });
  }
};
