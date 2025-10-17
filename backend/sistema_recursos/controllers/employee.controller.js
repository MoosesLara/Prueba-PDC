
const db = require('../models');
const Employee = db.Employee;

exports.create = async (req, res) => {
  const { companyIds, ...employeeData } = req.body;
  try {
    const employee = await Employee.create(employeeData);
    if (companyIds && companyIds.length > 0) {
      await employee.setCompanies(companyIds);
    }
    res.status(201).send(employee);
  } catch (error) {
    res.status(500).send({ message: error.message || "Error creating employee." });
  }
};

exports.findAll = async (req, res) => {
  try {
    const employees = await Employee.findAll({
      include: [{
        model: db.Company,
        as: 'companies',
        attributes: ['id', 'nombreComercial'],
        through: { attributes: [] }
      }]
    });
    res.send(employees);
  } catch (error) {
    res.status(500).send({ message: error.message || "Error retrieving employees." });
  }
};

exports.findOne = async (req, res) => {
  try {
    const employee = await Employee.findByPk(req.params.id, {
      include: [{
        model: db.Company,
        as: 'companies',
        through: { attributes: [] }
      }]
    });
    if (employee) {
      res.send(employee);
    } else {
      res.status(404).send({ message: "Employee not found." });
    }
  } catch (error) {
    res.status(500).send({ message: error.message || "Error retrieving employee." });
  }
};

exports.update = async (req, res) => {
  const { companyIds, ...employeeData } = req.body;
  try {
    const employee = await Employee.findByPk(req.params.id);
    if (!employee) {
      return res.status(404).send({ message: "Employee not found." });
    }
    
    await employee.update(employeeData);
    
    if (companyIds) { // Allows sending an empty array to remove all associations
      await employee.setCompanies(companyIds);
    }
    
    const updatedEmployee = await Employee.findByPk(req.params.id, {
        include: ['companies']
    });

    res.send(updatedEmployee);
  } catch (error) {
    res.status(500).send({ message: error.message || "Error updating employee." });
  }
};

exports.delete = async (req, res) => {
  try {
    const deleted = await Employee.destroy({ where: { id: req.params.id } });
    if (deleted) {
      res.status(204).send();
    } else {
      res.status(404).send({ message: "Employee not found." });
    }
  } catch (error) {
    res.status(500).send({ message: error.message || "Error deleting employee." });
  }
};
