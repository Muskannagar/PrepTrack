const express= require("express");
const router= express.Router()
router.post("/login", (req, res) => {
  console.log(req.body);
  res.json({ message: "Route working" });
});

module.exports = router;