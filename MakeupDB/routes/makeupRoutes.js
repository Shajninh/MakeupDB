const express = require("express");
const router = express.Router();

const controller = require("../controllers/makeupController");

router.route("/")
    .get(controller.listMakeup)
    .post(controller.addMakeup);

router.route("/:id")
    .get(controller.getMakeup)
    .put(controller.updateMakeup)
    .delete(controller.deleteMakeup);

module.exports = router;