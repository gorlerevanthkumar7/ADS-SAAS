const { createToken } = require("../utils/JWT_Token");
const { validateRequestBody } = require("../utils/Validation");

const UserLogin = async (req, res) => {
  try {
    const { user, password } = req?.body;
    if (!user || !password) {
      return res.status(400).json({ error: "Invalid request!" });
    }
    const bodyvalidation = ["user", "password"];
    await validateRequestBody(req, res, bodyvalidation);
    if (user !== "admin" || password !== "Admin@123") {
      return res.status(401).json({ error: "Please check user credentials!" });
    }
    const token = await createToken(user);
    return res.status(201).json({ Token: token });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
module.exports = { UserLogin };
