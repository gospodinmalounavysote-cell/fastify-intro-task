import { generateToken, buildIdGenerator } from "../utils.js";

export default (app) => {
  const users = [];

  const generateId = buildIdGenerator();

  app.get("/users/new", (req, res) => res.view("src/views/users/new"));

  // BEGIN (write your solution here)
  app.post("/users", (req, res) => {
    const token = generateToken();
    const user = {
      id: generateId(),
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      token,
    };

    users.push(user);

    res.cookie("token", token);
    res.redirect(`/users/${user.id}`);
  });

  app.get("/users/:id", (req, res) => {
    const user = users.find((item) => item.id === req.params.id);

    if (!user || user.token !== req.cookies.token) {
      res.status(404).send("User not found");
      return;
    }

    res.view("src/views/users/show", { user });
  });
  // END
};
