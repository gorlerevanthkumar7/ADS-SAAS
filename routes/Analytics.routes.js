const { Router } = require("express");
const { analytics } = require("../controller/Analytics.controller");

const router = Router();
/**
 * @swagger
 * /analytics:
 *   post:
 *     summary: Log an analytics event
 *     tags:
 *       - Analytics
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               projectId:
 *                 type: integer
 *                 example: 1
 *               eventType:
 *                 type: string
 *                 example: play
 *             required:
 *               - projectId
 *               - eventType
 *     responses:
 *       200:
 *         description: Event stored successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 Message:
 *                   type: string
 *                   example: Event stored successfully!
 *       400:
 *         description: Bad request - missing required fields
 *       404:
 *         description: Project not found
 *       500:
 *         description: Internal server error
 */
router.post("/", analytics);

module.exports = router;
