const db = require("../models");
const jobStatus = async (req, res) => {
  try {
    const {id} = req?.params
    if(!id){
      return res.status(400).json({ error: "Please Check job id!" });
    }
    const status_result=await db.Job.findByPk(id)
    if(!status_result){
      return res.status(404).json({ error: "Job not found!" });
    }
      return res.status(200).json({ Status: status_result?.status });

  } catch (error) {
      return res.status(500).json({ error: error.message });
  }
};

module.exports = {
  jobStatus,
};
