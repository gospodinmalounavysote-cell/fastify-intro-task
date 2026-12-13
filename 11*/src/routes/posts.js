import _ from "lodash";
import generatePosts from "../utils.js";

export default (app) => {
  const posts = generatePosts();

  // BEGIN (write your solution here)
  app.get("/posts", { name: "posts" }, (req, res) => {
    const rawPage = Number(req.query.page ?? 1);
    const page = rawPage < 1 || Number.isNaN(rawPage) ? 1 : rawPage;
    const per = 5;
    const offset = (page - 1) * per;
    const currentPosts = posts.slice(offset, offset + per);

    res.view("src/views/posts/index", { posts: currentPosts, page });
  });

  app.get("/posts/:id", { name: "post" }, (req, res) => {
    const post = posts.find((item) => String(item.id) === String(req.params.id));

    if (!post) {
      res.status(404).send("Page not found");
      return;
    }

    res.view("src/views/posts/show", { post });
  });
  // END
};
