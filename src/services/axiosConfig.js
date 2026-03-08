import axios from "axios";

export const axiosConfig = async (method, url, reqBody) => {
  try {
    const configObject = {
      method,
      url,
      data: reqBody,
    };

    const response = await axios(configObject);
    return response;
  } catch (error) {
    throw error;
  }
};