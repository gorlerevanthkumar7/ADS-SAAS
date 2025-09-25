const db = require("../models");
const fs = require("fs");
const renderQueue = require("../utils/Queue");
const { validateRequestBody } = require("../utils/Validation");
const createProject = async (req, res) => {
  try {
    const { title, description } = req.body;
    const bodyvalidation = ["title", "description"];
    await validateRequestBody(req, res, bodyvalidation);
    if (!title) {
      return res.status(400).json({ error: "Invalid request" });
    }
    const existing_project = await db.Project.findOne({
      where: { title: title },
    });
    if (existing_project) {
      return res.status(409).json({ error: "Project already exist!" });
    }
    const result = await db.Project.create({
      title: title,
      description: description,
    });
    if (result) {
      return res.status(201).json({Message:"Project stored successfully!"});
    }
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
const uploadFile = async (req, res) => {
  try {
    const pid = req.params.id;
    if (!pid) {
      return res.status(400).json({ error: "Invalid request" });
    }
    const projectresult = await db.Project.findByPk(pid);
    if (!projectresult) {
      return res.status(404).json({ error: "Project details are not found!" });
    }
    if (!req.file) {
      return res.status(400).json({ error: "Please upload the file!" });
    }
    const filepath = req.file.path;
    const assetType = req.file.mimetype.startsWith("image/")
      ? "image"
      : "video";
    const result = await db.Asset.create({
      path: filepath,
      p_id: pid,
      type: assetType,
    });
    if (result) {
      return res.status(201).json(result);
    }
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
const jobRender = async (req, res) => {
  try {
    const pid = req.params.id;
    const project = await db.Project.findByPk(pid);
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }
    const asset = await db.Asset.findOne({
      where: { p_id: pid, type: "video" },
    });
    if (!asset) {
      return res
        .status(400)
        .json({ error: "No video asset found for the project" });
    }

    const jobDbEntry = await db.Job.create({ status: "pending", p_id: pid });

    await renderQueue.add("render", {
      jobId: jobDbEntry.id,
      projectId: pid,
      inputPath: asset.path,
    });

    return res
      .status(202)
      .json({ jobId: jobDbEntry.id, status: jobDbEntry.status });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
module.exports = {
  createProject,
  uploadFile,
  jobRender,
};
