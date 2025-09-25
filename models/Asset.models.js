module.exports = (sequelize, DataTypes) => {
  const Asset = sequelize.define(
    "Asset",
    {
      path: {
        type: DataTypes.STRING,
      },
      type:{
        type: DataTypes.STRING(20),
      }
    },
    {
      timestamps: true,
    }
  );

  return Asset;
};
