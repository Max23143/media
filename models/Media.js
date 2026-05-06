const mongoose = require("mongoose");

const mediaSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            trim: true,
            default: ""
        },

        mediaUrl: {
            type: String,
            required: true
        },

        mediaType: {
            type: String,
            required: true,
            enum: ["image", "video"]
        },

        publicId: {
            type: String,
            required: true
        },

        uploadedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

const Media = mongoose.model("Media", mediaSchema);

module.exports = Media;