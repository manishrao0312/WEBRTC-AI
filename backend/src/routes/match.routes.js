const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const match = require("../controllers/match.controller");

router.get("/", auth, match.getMatches);

module.exports = router;
