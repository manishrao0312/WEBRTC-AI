const Skill = require("../models/skill.model");

exports.addSkill = async (req, res) => {
  const { skillName, level, type } = req.body;

  const skill = await Skill.addSkill(
    req.userId,
    skillName,
    level,
    type
  );

  res.json(skill);
};

exports.getMySkills = async (req, res) => {
  const skills = await Skill.getUserSkills(req.userId);
  res.json(skills);
};
