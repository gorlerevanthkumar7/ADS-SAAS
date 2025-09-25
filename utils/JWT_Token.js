const { verify, sign } = require("jsonwebtoken");
require("dotenv").config();

const createToken = async (user) => {
  return sign(
    {
      id: user,
    },
    process.env.JWTSECRET,
    {
      expiresIn: "1d",
    }
  );
};

const verifyToken = async (req, res, next) => {
  const token = req.headers.authorization?.split("Bearer ")[1];
  if (!token) {
    return res.status(404).json({ error: "Authentication is failed!" });
  }
  try {
    const payload = await verify(token, process.env.JWTSECRET);
    console.log(payload);

    if (payload.id) {
      req.user = payload.id;
      next();
    } else {
      return res.status(400).json({ error: "Authentication is failed!" });
    }
  } catch (error) {
    if (error?.message === "jwt expired") {
      return res.status(401).json({ error: "Token expired!" });
    }
    return res.status(500).json({ error: error.message });
  }
};

module.exports = { createToken, verifyToken };
