const Makeup = require("../models/makeupModel");

function listMakeup(req, res) {
  //grabs the ?search=.. value from the URL
  const search = req.query.search;
  return res.json(Makeup.getAllMakeup(search));
}

function addMakeup(req, res) {
  const { brandName, productName, category } = req.body || {};
  if (!brandName || !productName || !category) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const newMakeup = Makeup.createMakeup(brandName, productName, category);
  return res.status(201).json(newMakeup ?? { message: "Makeup item created" });
}

function getMakeup(req, res) {
  const makeupItem = Makeup.getMakeupById(req.params.id);
  if (!makeupItem) {
    return res.status(404).json({ error: "Makeup item not found" });
  }
  return res.json(makeupItem);
}

function updateMakeup(req, res) {
  const { brandName, productName, category } = req.body || {};
  if (!brandName || !productName || !category) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const updated = Makeup.updateMakeupById(req.params.id, brandName, productName, category);
  if (!updated) {
    return res.status(404).json({ error: "Makeup item not found" });
  }
  return res.json(Makeup.getMakeupById(req.params.id));
}

function deleteMakeup(req, res) {
  const deleted = Makeup.deleteMakeupById(req.params.id);
  if (!deleted) {
    return res.status(404).json({ error: "Makeup item not found" });
  }
  return res.status(204).send();
}

module.exports = {
  listMakeup,
  addMakeup,
  getMakeup,
  updateMakeup,
  deleteMakeup,
};