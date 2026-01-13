import axios from "axios";

export const requestMethods = {
  post: async (url: string, data: any) => {
    try {
      const response = await axios.post(url, data);
      return response.data;
    } catch (err: any) {
      throw new Error(err.response?.data?.message || "API call failed");
    }
  },
};
