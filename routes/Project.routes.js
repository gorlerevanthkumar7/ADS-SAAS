const { Router } = require("express");
const {
  createProject,
  uploadFile,
  jobRender,
} = require("../controller/Project.controller");

const multer = require("multer");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./files");
  },
  filename: function (req, file, cb) {
    const timestamp = Date.now();
    cb(null, timestamp + "_" + file.originalname);
  },
});
const allowedMimeTypes = [
  "image/jpeg",
  "image/png",
  "image/jpg",
  "video/mp4",
  "video/mpeg",
  "video/quicktime",
];

const fileFilter = (req, file, cb) => {
  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new multer.MulterError(
        "LIMIT_UNEXPECTED_FILE",
        "Only image and video files are allowed"
      ),
      false
    );
  }
};
const upload = multer({ storage: storage, fileFilter: fileFilter });

const router = Router();
/**
 * @swagger
 * /project:
 *   post:
 *     summary: Create a new project
 *     tags:
 *       - Projects
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: My New Project
 *               description:
 *                 type: string
 *                 example: This is a sample project description.
 *             required:
 *               - title
 *     responses:
 *       201:
 *         description: Project created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 Message:
 *                   type: string
 *                   example: Project stored successfully!
 *       400:
 *         description: Invalid request (missing title)
 *       409:
 *         description: Project already exists
 *       500:
 *         description: Server error
 */
router.post("/", createProject);
/**
 * @swagger
 * /project/{id}/assets:
 *   post:
 *     summary: Upload an asset (image or video) for a project
 *     tags:
 *       - Assets
 *     parameters:
 *       - name: id
 *         in: path
 *         description: Project ID to upload asset for
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: File uploaded successfully
 *       400:
 *         description: Invalid request or missing file
 *       404:
 *         description: Project not found
 *       500:
 *         description: Server error
 */
function singleFileUpload(req, res, next) {
  const uploader = upload.single("file"); // field name must be 'asset'

  uploader(req, res, function (err) {
    if (
      err instanceof multer.MulterError &&
      err.code === "LIMIT_UNEXPECTED_FILE"
    ) {
      // User tried multiple files
      return res.status(400).json({ error: "Multiple files upload or invalid file type not allowed. Please upload only one image or video file!" });
    } else if (err) {
      // Other Multer error
      return res.status(400).json({ error: err.message });
    }
    next(); // continue to controller
  });
}
router.post("/:id/assets", singleFileUpload, uploadFile);
/**
 * @swagger
 * /project/{id}/render:
 *   post:
 *     summary: Enqueue a render job for a specific project
 *     tags:
 *       - Render Jobs
 *     parameters:
 *       - name: id
 *         in: path
 *         description: Project ID to render
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       202:
 *         description: Render job enqueued successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 jobId:
 *                   type: integer
 *                   example: 123
 *                 status:
 *                   type: string
 *                   example: pending
 *       400:
 *         description: No video asset found for the project
 *       404:
 *         description: Project not found
 *       500:
 *         description: Internal server error
 */

router.post("/:id/render", jobRender);

module.exports = router;
//  *         content:
//  *           application/json:
//  *             schema:
//  *               type: object
//  *               properties:
//  *                 id:
//  *                   type: integer
//  *                 path:
//  *                   type: string
//  *                 p_id:
//  *                   type: integer
//  *                 type:
//  *                   type: string
//  *                   enum: [image, video]
