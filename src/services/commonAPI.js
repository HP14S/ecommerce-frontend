import axios from "axios"

export const commonAPI= async (httpmethod,url,reqBody)=>{
    const reqConfig={
        method:httpmethod,
        url,
        data:reqBody
    }
    return await axios(reqConfig).then((res)=>{
        return res
    })
    .catch((err)=>{
        return err
    })
}