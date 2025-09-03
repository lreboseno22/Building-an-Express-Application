import express from "express";

const router = express.Router();

export default function userRoutes(users){
// ROUTES
router
  .route("/users")
  .get((req, res) => {
    res.json(users);
  })
  .post((req, res, next) => {
    const name = req.body.name;

    if (!name) {
      const err = new Error("Name is required");
      err.statusCode = 400;
      return next(err);
    }

    const newUser = {
      id: users.length + 1,
      name,
    };

    users.push(newUser);
    res.status(201).json(newUser);
  });

router
  .route("/users/:id")
  .put((req, res, next) => {
    const id = parseInt(req.params.id);
    const name = req.body.name;

    const user = users.find((u) => u.id === id);

    if (!user) {
      const err = new Error("User not found");
      err.statusCode = 404;
      return next(err);
    }
    if (!name) {
      const err = new Error("Name is required");
      err.statusCode = 400;
      return next(err);
    }

    user.name = name;
    res.json(user);
  });

  return router;
}
