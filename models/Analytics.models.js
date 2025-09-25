module.exports = (sequelize, DataTypes) => {
  const Analytics = sequelize.define(
    "Analytics",
    {
      eventType: {
        type: DataTypes.STRING,
      }
    },
    {
      timestamps: true,
    }
  );

  return Analytics;
};
