import api from "../api/axios";

class UploadService {

    async uploadFile(file) {
        const formData = new FormData();

        formData.append("file", file);

        const response = await api.post(
            "/upload",
            formData,
            {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            }
        );

        return response.data;
    }

    async deleteFile(fileId) {
        const response = await api.delete(`/upload/${fileId}`);
        return response.data;
    }
}

export default new UploadService();