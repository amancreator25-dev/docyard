import api from "../api/axios";

class PostService {

    async createPost(postData) {
        const response = await api.post(
            "/posts",
            postData,
            {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            }
        );

        return response.data;
    }

    async getPosts() {
        const response = await api.get("/posts");
        return response.data;
    }

    async getPost(id) {
        const response = await api.get(`/posts/${id}`);
        return response.data;
    }

    async updatePost(id, postData) {
        const response = await api.put(
            `/posts/${id}`,
            postData,
            {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            }
        );

        return response.data;
    }

    async deletePost(id) {
        const response = await api.delete(`/posts/${id}`);
        return response.data;
    }

    async searchPosts(query) {
        const response = await api.get(`/posts/search?q=${query}`);
        return response.data;
    }
}

export default new PostService();