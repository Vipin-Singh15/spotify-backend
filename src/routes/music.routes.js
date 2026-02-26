const express = require("express");
const musicController = require("../controllers/music.controller");
const multer = require("multer");
const authMiddlware = require("../middlewares/auth.middleware");

const upload = multer({
  storage: multer.memoryStorage(),
});

const router = express.Router();

router.post(
  "/upload",
  authMiddlware.authArtist,
  upload.single("music"),
  musicController.createMusic,
);

router.post("/album", authMiddlware.authArtist, musicController.createAlbum);

router.get("/", authMiddlware.authUser, musicController.getAllMusics);

router.get("/albums", authMiddlware.authUser, musicController.getAlbums);

router.get("/albums/:albumId", authMiddlware.authUser, musicController.getAlbumById);

module.exports = router;
