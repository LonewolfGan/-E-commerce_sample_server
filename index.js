import express from "express";
import jsonServer from "json-server";
import auth from "json-server-auth";

const server = express();
server.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "*");
  next();
});

const router = jsonServer.router("./db.json");
server.use("api", router);
server.db = router.db;

const middlewares = jsonServer.defaults();
const rules = auth.rewriter({
  products: 444,
  featured_products: 444,
  users: 600,
  orders: 660,
});

server.use(middlewares);
server.use(rules);
server.use(auth);
server.use(router);

server.listen(3001, () => {
  console.log("Server is running on port 3001");
});
