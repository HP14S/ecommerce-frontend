import { commonAPI } from "./commonAPI";
import { serverURL} from "./serverURL";


export const addProductAPI =async(reqBody)=>{
 return await  commonAPI("POST",`${serverURL}/products`,reqBody)
}


export const getProductAPI = async (path = "") => {
  return await commonAPI("GET", `${serverURL}/products${path}`);
};



export const deleteProductAPI = async (id) => {
  return await commonAPI("DELETE", `${serverURL}/products/${id}`);
}


export const updateProductAPI = async (id, reqBody) => {
  return await commonAPI("PUT", `${serverURL}/products/${id}`, reqBody);
};
