const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const skill = require("../controllers/skill.controller");

router.post("/", auth, skill.addSkill);
router.get("/", auth, skill.getMySkills);

module.exports = router;
