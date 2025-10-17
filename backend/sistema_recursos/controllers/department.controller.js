
const db = require('../models');
const Department = db.Department;

exports.create = async (req, res) => {
  try {
    const department = await Department.create(req.body);
    res.status(201).send(department);
  } catch (error) {
    res.status(500).send({ message: error.message || "Error creating department." });
  }
};

exports.findAll = async (req, res) => {
  try {
    const departments = await Department.findAll({ include: ['country'] });
    res.send(departments);
  } catch (error) {
    res.status(500).send({ message: error.message || "Error retrieving departments." });
  }
};

exports.findOne = async (req, res) => {
  try {
    const department = await Department.findByPk(req.params.id, { include: ['country'] });
    if (department) {
      res.send(department);
    } else {
      res.status(404).send({ message: "Department not found." });
    }
  } catch (error) {
    res.status(500).send({ message: error.message || "Error retrieving department." });
  }
};

exports.update = async (req, res) => {
  try {
    const [updated] = await Department.update(req.body, { where: { id: req.params.id } });
    if (updated) {
      const updatedDepartment = await Department.findByPk(req.params.id);
      res.send(updatedDepartment);
    } else {
      res.status(404).send({ message: "Department not found." });
    }
  } catch (error) {
    res.status(500).send({ message: error.message || "Error updating department." });
  }
};

exports.delete = async (req, res) => {
  try {
    const deleted = await Department.destroy({ where: { id: req.params.id } });
    if (deleted) {
      res.status(204).send();
    } else {
      res.status(404).send({ message: "Department not found." });
    }
  } catch (error) {
    res.status(500).send({ message: error.message || "Error deleting department." });
  }
};
