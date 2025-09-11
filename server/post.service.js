const postModel = require("../models/post.model")

class PostService {
    async getAll() {
        const allPosts = await postModel.find()
        return allPosts
    }

    async create(post) {
        const newPost = await postModel.create(post)
        return newPost
    }

    async delete(id) {
        const deletePost = await postModel.findByIdAndDelete(id)
        return deletePost
    }

    async edit(post, id) {
        if (!id) {
            throw new Error("Id not found!")
        }
        const updatedData = await postModel.findByIdAndUpdate(id, post, { new: true })
        return updatedData
    }

    async getOne(id) {
        const onePost = await postModel.findById(id)
        return onePost
    }
}

module.exports = new PostService()