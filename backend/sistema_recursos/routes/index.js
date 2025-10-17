
const express = require('express');
const router = express.Router();

const countryRoutes = require('./countries.routes');
const departmentRoutes = require('./departments.routes');
const municipalityRoutes = require('./municipalities.routes');
const companyRoutes = require('./companies.routes');
const employeeRoutes = require('./employees.routes');

router.use('/countries', countryRoutes);
router.use('/departments', departmentRoutes);
router.use('/municipalities', municipalityRoutes);
router.use('/companies', companyRoutes);
router.use('/employees', employeeRoutes);

module.exports = router;
