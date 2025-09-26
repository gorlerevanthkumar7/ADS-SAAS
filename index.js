const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const ProjectRoute = require("./routes/Project.routes")
const JobsRoute = require("./routes/Jobs.routes")
const AnalyticsRoute = require("./routes/Analytics.routes");
const UserRoute = require("./routes/User.routes");

const setupSwagger = require("./utils/Swagger");
const { verifyToken } = require("./utils/JWT_Token.js");
const path = require("path");

app.use(bodyParser.json());
setupSwagger(app);
require("./utils/Worker.js")
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "/views/serverRunning.html"));
});
app.use("/login",UserRoute)
app.use("/project",verifyToken,ProjectRoute)
app.use("/jobs",verifyToken,JobsRoute)
app.use("/analytics",verifyToken,AnalyticsRoute)
app.listen(8888, () => {
  console.log("SERVER RUNNING ON 8888");
});