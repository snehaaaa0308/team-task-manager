const Project = require("../models/Project");

const createProject = async (req, res) => {
  try {
    const project = await Project.create({
      projectName: req.body.projectName,
      description: req.body.description,
      createdBy: req.user.id,
      members: req.body.members || []
    });

    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProjects = async (req, res) => {
  try {
    const projects = await Project.find()
      .populate("createdBy", "name email")
      .populate("members", "name email");

    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createProject,
  getProjects
};