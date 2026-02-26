const musicModel = require("../models/music.model");
const albumModel = require("../models/album.model");
const jwt = require("jsonwebtoken");
const { uploadFile } = require("../services/storage.service");

async function createMusic(req, res) {
  try {
    const { title } = req.body;
    const musicFile = req.file;

    const result = await uploadFile(musicFile.buffer.toString("base64"));

    const music = await musicModel.create({
      uri: result.url,
      title,
      artist: req.user.id,
    });

    res.status(201).json({
      message: "Music created successfully",
      music: {
        id: music._id,
        uri: music.uri,
        title: music.title,
        artist: music.artist,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(401).json({ message: "Unauthorized" });
  }
}

async function createAlbum(req, res) {
  try {
    const { title, musics } = req.body;

    const album = await albumModel.create({
      title,
      artist: req.user.id,
      musics: musics,
    });

    res.status(201).json({
      message: "Album created successfully.",
      album: {
        id: album._id,
        title: album.title,
        artist: album.artist,
        musics: album.musics,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(401).json({ message: "Unauthorized" });
  }
}

async function getAllMusics(req, res) {
  try {
    const musics = await musicModel
      .find()
      .skip(1)
      .limit(20)
      .populate("artist", "username email");
    res.status(200).json({
      message: "Musics fetched successfully",
      musics: musics,
    });
  } catch (error) {
    console.error("Error in fetching all the musics");
  }
}
async function getAlbums(req, res) {
  try {
    const albums = await albumModel
      .find()
      .select("title artist")
      .populate("artist", "username email");
    res.status(200).json({
      message: "Albums fetched successfully",
      albums: albums,
    });
  } catch (err) {
    console.error("Error in fetching all the albums");
  }
}

async function getAlbumById(req, res) {
  try {
    const albumId = req.params.albumId;

    const album = await albumModel
      .findById(albumId)
      .populate("artist", "username email")
      .populate("musics");

    return res.status(200).json({
      message: "Musics for the album fetched successfully",
      album: album,
    });
  } catch (err) {
    console.error("Error in fetching musics of the album");
  }
}

module.exports = {
  createMusic,
  createAlbum,
  getAllMusics,
  getAlbums,
  getAlbumById,
};
