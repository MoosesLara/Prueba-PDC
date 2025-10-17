
const sequelize = require('../config/database');
const { DataTypes } = require('sequelize');

const db = {};

db.sequelize = sequelize;

// Import models
db.Country = require('./country.model')(sequelize, DataTypes);
db.Department = require('./department.model')(sequelize, DataTypes);
db.Municipality = require('./municipality.model')(sequelize, DataTypes);
db.Company = require('./company.model')(sequelize, DataTypes);
db.Employee = require('./employee.model')(sequelize, DataTypes);

// Define associations

// Country -> Department
db.Country.hasMany(db.Department, { foreignKey: 'countryId', as: 'departments' });
db.Department.belongsTo(db.Country, { foreignKey: 'countryId', as: 'country' });

// Department -> Municipality
db.Department.hasMany(db.Municipality, { foreignKey: 'departmentId', as: 'municipalities' });
db.Municipality.belongsTo(db.Department, { foreignKey: 'departmentId', as: 'department' });

// Municipality -> Company
db.Municipality.hasMany(db.Company, { foreignKey: 'municipalityId', as: 'companies' });
db.Company.belongsTo(db.Municipality, { foreignKey: 'municipalityId', as: 'municipality' });

// Company <-> Employee (Many-to-Many)
db.Company.belongsToMany(db.Employee, { through: 'CompanyEmployee', as: 'employees', foreignKey: 'companyId' });
db.Employee.belongsToMany(db.Company, { through: 'CompanyEmployee', as: 'companies', foreignKey: 'employeeId' });

module.exports = db;
