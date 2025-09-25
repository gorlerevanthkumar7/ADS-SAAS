const { Router } = require("express");
const { UserLogin } = require("../controller/UserAuth.controller");

const router = Router();
/**
 * @swagger
 * /login:
 *   post:
 *     summary: User login to get JWT token
 *     tags:
 *       - Authentication
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               user:
 *                 type: string
 *                 example: admin
 *               password:
 *                 type: string
 *                 example: Admin@123
 *             required:
 *               - user
 *               - password
 *     responses:
 *       201:
 *         description: Login successful, token returned
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 Token:
 *                   type: string
 *                   example: eyJhbGciOiJIUzI1NiIsInR...
 *       400:
 *         description: Invalid request (missing user or password)
 *       401:
 *         description: Unauthorized (invalid credentials)
 *       500:
 *         description: Server error
 */

router.post("/", UserLogin);

module.exports = router;
