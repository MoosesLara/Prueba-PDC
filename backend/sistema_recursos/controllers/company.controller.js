
const db = require('../models');
const Company = db.Company;

exports.create = async (req, res) => {
  try {
    const company = await Company.create(req.body);
    res.status(201).send(company);
  } catch (error) {
    res.status(500).send({ message: error.message || "Error creating company." });
  }
};

exports.findAll = async (req, res) => {
  try {
    const companies = await Company.findAll({
      include: [{
        model: db.Municipality,
        as: 'municipality',
        include: [{
          model: db.Department,
          as: 'department',
          include: ['country']
        }]
      }]
    });
    res.send(companies);
  } catch (error) {
    res.status(500).send({ message: error.message || "Error retrieving companies." });
  }
};

exports.findOne = async (req, res) => {
  try {
    const company = await Company.findByPk(req.params.id, {
      include: [{
        model: db.Municipality,
        as: 'municipality',
        include: [{
          model: db.Department,
          as: 'department',
          include: ['country']
        }]
      }, {
        model: db.Employee,
        as: 'employees',
        through: { attributes: [] } // Don't include join table attributes
      }]
    });
    if (company) {
      res.send(company);
    } else {
      res.status(404).send({ message: "Company not found." });
    }
  } catch (error) {
    res.status(500).send({ message: error.message || "Error retrieving company." });
  }
};

exports.update = async (req, res) => {
  try {
    const [updated] = await Company.update(req.body, { where: { id: req.params.id } });
    if (updated) {
      const updatedCompany = await Company.findByPk(req.params.id);
      res.send(updatedCompany);
    } else {
      res.status(404).send({ message: "Company not found." });
    }
  } catch (error) {
    res.status(500).send({ message: error.message || "Error updating company." });
  }
};

exports.delete = async (req, res) => {
  try {
    const deleted = await Company.destroy({ where: { id: req.params.id } });
    if (deleted) {
      res.status(204).send();
    } else {
      res.status(404).send({ message: "Company not found." });
    }
  } catch (error) {
    res.status(500).send({ message: error.message || "Error deleting company." });
  }
};
