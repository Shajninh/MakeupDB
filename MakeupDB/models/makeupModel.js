const db = require("../config/dbConnect");

function createMakeup(brandName, productName, category) {
  const result = db
    .prepare(
      `
      INSERT INTO makeup (brandName, productName, category)
      VALUES (?, ?, ?)
    `
    )
    .run(brandName, productName, category);

  return getMakeupById(result.lastInsertRowid);
}

function getAllMakeup(search) {
  //grab every row from the makeup table
  const allItems = db.prepare("SELECT * FROM makeup").all();

  if (!search) {
    return allItems;
  }

  const keyword = search.toLowerCase();

  //keep only the items where the brand, product, or category includes the keyword
  return allItems.filter((item) => {
    return (
      item.brandName.toLowerCase().includes(keyword) ||
      item.productName.toLowerCase().includes(keyword) ||
      item.category.toLowerCase().includes(keyword)
    );
  });
}
 
function getMakeupById(id) {
  return db.prepare("SELECT * FROM makeup WHERE id = ?").get(id);
}

function updateMakeupById(id, brandName, productName, category) {
  const result = db
    .prepare(
      `
      UPDATE makeup SET brandName = ?, productName = ?, category = ? WHERE id = ?
    `
    )
    .run(brandName, productName, category, id);
  return result.changes > 0;
}

function deleteMakeupById(id) {
  const result = db.prepare("DELETE FROM makeup WHERE id = ?").run(id);
  return result.changes > 0;
}

module.exports = {
  createMakeup,
  getAllMakeup,
  getMakeupById,
  updateMakeupById,
  deleteMakeupById,
};