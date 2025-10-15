const express = require("express");
const { body } = require("express-validator");
const authCtrl = require("../controllers/auth.controller");
const taskCtrl = require("../controllers/task.controller");
const auth = require("../middlewares/auth.middleware");
const { permit } = require("../middlewares/role.middleware");

const router = express.Router();

router.post(
  "/auth/signup",
  [
    body("name").isString().notEmpty(),
    body("email").isEmail(),
    body("password").isLength({ min: 6 }),
  ],
  authCtrl.signup
);

router.post(
  "/auth/login",
  [body("email").isEmail(), body("password").notEmpty()],
  authCtrl.login
);

router.post(
  "/auth/refresh",
  [body("refreshToken").notEmpty()],
  authCtrl.refresh
);

router.post("/auth/logout", [body("refreshToken").notEmpty()], authCtrl.logout);

router.post(
  "/tasks",
  auth,
  [body("title").isString().notEmpty()],
  taskCtrl.create
);

router.get("/tasks", auth, taskCtrl.list);
router.get("/tasks/:id", auth, taskCtrl.get);
router.put("/tasks/:id", auth, taskCtrl.update);
router.delete("/tasks/:id", auth, permit("Admin", "Manager"), taskCtrl.remove);

module.exports = router;
