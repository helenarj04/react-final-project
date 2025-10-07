// import axios from "axios";



// const baseUrl = 'http://localhost:30000/bags/api/v1';




// const getProducts = async (from, limit) => {
    
//     const response = await axios.get(`${baseUrl}/product/pagination/${from}/${limit}`);
//     return response.data;
// }


// export const ProductService = {
//     getProducts: getProducts,
// }
// ProductService.js

import { productDetail } from "../data"; 

const getProducts = async (from = 0, limit = 10) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(productDetail.slice(from, from + limit));
    }, 500); 
  });
};

export const ProductService = {
  getProducts,
};
