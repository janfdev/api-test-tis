const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const rateLimit = require("express-rate-limit");
const swaggerUi = require("swagger-ui-express");

const app = express();
const router = require("./routes/routes");

app.use(cors());

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Rate Limiter Configuration
const limiter = rateLimit({
  windowMs: 30 * 60 * 1000, // 30 menit
  max: 100, // batasi setiap IP hingga 100 permintaan per windowMs
  message: "Too many requests from this IP, please try again after 30 minutes",
});

// Apply rate switching to all requests
app.use(limiter);

const port = 3000;

const swaggerSpec = require("./utils/swagger");

// Swagger UI Setup
app.use(
  "/docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    customSiteTitle: "API Public TESTING Documentation by Ojan",
    customCss: ".swagger-ui .topbar { display: none }",
  })
);

// Redirect root to docs
app.get("/", (req, res) => {
  res.redirect("/docs");
});

app.use("/api", router);

app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});
