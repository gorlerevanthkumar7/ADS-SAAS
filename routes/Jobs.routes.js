const { Router } = require("express");
const { jobStatus } = require("../controller/Jobs.controller");

const router = Router();
/**
 * @swagger
 * /jobs/{id}:
 *   get:
 *     summary: Get the status of a render job by ID
 *     tags:
 *       - Job Status
 *     parameters:
 *       - name: id
 *         in: path
 *         description: Job ID to retrieve status for
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Job status retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 Status:
 *                   type: string
 *                   example: pending
 *       400:
 *         description: Invalid job ID supplied
 *       404:
 *         description: Job not found
 *       500:
 *         description: Server error
 */
router.get("/:id", jobStatus);

module.exports = router;
