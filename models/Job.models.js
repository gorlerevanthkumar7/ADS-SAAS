module.exports = (sequelize, DataTypes) => {
  const Job = sequelize.define(
    "Job",
    {
      status: {
        type: DataTypes.ENUM("pending", "processing", "done", "failed"),
        defaultValue: "pending",
      },
    },
    {
      timestamps: true,
    }
  );

  return Job;
};
