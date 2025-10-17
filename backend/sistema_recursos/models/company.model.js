
module.exports = (sequelize, DataTypes) => {
  const Company = sequelize.define('Company', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nit: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    razonSocial: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    nombreComercial: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    telefono: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    correoElectronico: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },
    municipalityId: {
      type: DataTypes.INTEGER,
      references: {
        model: 'Municipalities',
        key: 'id',
      },
    },
  });
  return Company;
};
