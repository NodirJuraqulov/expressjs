// const postModel = require("../models/post.model")
const postService = require("../services/post.service")

class PostController {
    async getAll(req, res) {
        try {
            console.log(req.requestTime);
            
            const allPosts = await postService.getAll()
            res.status(200).json(allPosts)
        } catch (error) {
            res.status(500).json(error)
        }
    }

    async create(req, res) {
        try {            
            // const { title, body } = req.body
            const post = await postService.create(req.body, req.files.picture)
            res.status(201).json(post)
        } catch (error) {
            res.status(500).json(error)
        }
    }

    async delete(req, res) {
        try {
            const deletePost = await postService.delete(req.params.id)
            res.status(200).json(deletePost)
        } catch (error) {
            res.status(500).json(error)
        }
    }

    async edit(req, res) {
        try {
            const { body, params } = req
            const editPost = await postService.edit(body, params.id)
            res.status(200).json(editPost)
        } catch (error) {
            res.status(500).json(error)
        }
    }

    async getOne(req, res) {
        try {
            const onePost = await postService.getOne(req.params.id)
            res.status(200).json(onePost)
        } catch (error) {
            res.status(500).json(error)
        }
    }
}

module.exports = new PostController()