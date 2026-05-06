const express = require("express");
const { Readable } = require("stream");

const cloudinary = require("../config/cloudinary");
const Media = require("../models/Media");
const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

const uploadToCloudinary = (fileBuffer) => {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder: "mediavault",
                resource_type: "auto"
            },
            (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(result);
                }
            }
        );

        Readable.from(fileBuffer).pipe(uploadStream);
    });
};

router.post("/upload", authMiddleware, upload.single("media"), async (req, res) => {
    try {
        const { title, description } = req.body;

        if (!title || title.trim() === "") {
            return res.status(400).json({
                message: "Title is required"
            });
        }

        if (!req.file) {
            return res.status(400).json({
                message: "Media file is required"
            });
        }

        const result = await uploadToCloudinary(req.file.buffer);

        const mediaType = result.resource_type === "video" ? "video" : "image";

        const newMedia = await Media.create({
            title: title.trim(),
            description: description || "",
            mediaUrl: result.secure_url,
            mediaType: mediaType,
            publicId: result.public_id,
            uploadedBy: req.user._id
        });

        res.status(201).json({
            message: "Media uploaded successfully",
            media: newMedia
        });
    } catch (error) {
        console.error("Upload error:", error.message);

        res.status(500).json({
            message: "Server error during media upload"
        });
    }
});

router.get("/", async (req, res) => {
    try {
        const { search, type } = req.query;

        const filter = {};

        if (search) {
            filter.title = {
                $regex: search,
                $options: "i"
            };
        }

        if (type === "image" || type === "video") {
            filter.mediaType = type;
        }

        const media = await Media.find(filter)
            .populate("uploadedBy", "name email")
            .sort({ createdAt: -1 });

        res.json(media);
    } catch (error) {
        console.error("Get media error:", error.message);

        res.status(500).json({
            message: "Server error while getting media"
        });
    }
});

router.get("/my-media", authMiddleware, async (req, res) => {
    try {
        const media = await Media.find({
            uploadedBy: req.user._id
        }).sort({ createdAt: -1 });

        res.json(media);
    } catch (error) {
        console.error("Get my media error:", error.message);

        res.status(500).json({
            message: "Server error while getting your media"
        });
    }
});

router.delete("/:id", authMiddleware, async (req, res) => {
    try {
        const media = await Media.findById(req.params.id);

        if (!media) {
            return res.status(404).json({
                message: "Media not found"
            });
        }

        if (media.uploadedBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "You are not allowed to delete this media"
            });
        }

        await cloudinary.uploader.destroy(media.publicId, {
            resource_type: media.mediaType
        });

        await Media.findByIdAndDelete(req.params.id);

        res.json({
            message: "Media deleted successfully"
        });
    } catch (error) {
        console.error("Delete media error:", error.message);

        res.status(500).json({
            message: "Server error while deleting media"
        });
    }
});

module.exports = router;