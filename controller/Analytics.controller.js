const db = require("../models");

const analytics = async (req, res) => {
  try {
    const { projectId, eventType } = req?.body;
    const bodyvalidation = ["projectId", "eventType"];
    await validateRequestBody(req, res, bodyvalidation);
    if (!projectId || !eventType) {
      return res.status(400).json({ error: "Please Check request!" });
    }
    const projectdetails = await db.Project.findByPk(projectId);
    if (!projectdetails) {
      return res.status(404).json({ error: "Project details not found!" });
    }
    await db.Analytics.create({
      projectId,
      eventType,
    });
    return res.status(200).json({ Message: "Event stored successfully!" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: error.message });
  }
};

module.exports = {
  analytics,
};
