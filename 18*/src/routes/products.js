export default (app, db) => {
  app.get("/products/new", (req, res) => {
    res.view("src/views/products/new");
  });

  app.get("/products", (req, res) => {
    db.all("SELECT * FROM products", (err, products) => {
      if (err) {
        res.status(500).send(err);
        return;
      }
      res.view("src/views/products/index", { products });
    });
  });

  app.get("/products/:id", (req, res) => {
    const { id } = req.params;
    db.get("SELECT * FROM products WHERE id = ?", [id], (err, product) => {
      if (err) {
        res.status(500).send(err);
        return;
      }
      if (!product) {
        res.status(404).send("Product not found");
        return;
      }
      res.view("src/views/products/show", { product });
    });
  });

  app.post("/products", (req, res) => {
    const { title, description, price } = req.body;
    db.run(
      "INSERT INTO products (title, description, price) VALUES (?, ?, ?)",
      [title, description, Number(price)],
      (err) => {
        if (err) {
          res.status(500).send(err);
          return;
        }
        res.redirect("/products");
      }
    );
  });
};
