const validateRequestBody = async (req, res, requiredFields) => {
  return new Promise((resolve, reject) => {
    try {
      if (!req.body) {
        return res.status(400).json({ error: "Invalid request" });
      }
      const requestBodyKeys = Object.keys(req.body);
      const hasOnlyRequiredFields = requestBodyKeys.every((field) =>
        requiredFields.includes(field)
      );
      if (!hasOnlyRequiredFields) {
        return res.status(400).json({ error: "Invalid request body" });
      }
      resolve(true);
    } catch (err) {
      reject(err);
    }
  });
};

module.exports = { validateRequestBody };
