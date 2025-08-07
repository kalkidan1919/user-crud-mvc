const express=require("express");
const {
  getAllUsers,
  createUser,
  getUserById,
  updateUserAge,
  updateUserName,
  updatePhoneNumber,
  updateUserData,
  deleteUser,
} = require("../Controller/userController");
const router=express.Router();
router.get("/", getAllUsers);
router.post("/", createUser);
router.get("/:id", getUserById);
router.patch("/:id/age", updateUserAge);
router.patch("/:id/name", updateUserName);
router.patch("/:id/phone", updatePhoneNumber);
router.put("/:id", updateUserData);
router.delete("/:id", deleteUser);

module.exports = router;
