import axios from "axios";

export const getDataById = async (id) => {
  const res = await axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`);
  return res.data;
};