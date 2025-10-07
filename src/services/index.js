import { productDetail } from "../data";




const service = {
  getData: ({from, to}) => {
        return new Promise((resolve, reject) => {
        
            const data = productDetail.slice(from, to);

      resolve({
        count: productDetail.length,
        data: data,
      });
    });
  },
};


export default service;