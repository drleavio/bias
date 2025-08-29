import axios from "axios"

// const api_url="http://4.213.118.21:5001"

const api_url="http://4.213.118.21:5001"


export const configSetup=async(data)=>{
    try {
        const response=await axios.post(`${api_url}/v2/rag/set_config`,{
            embed_model_name:data.embed_model_name,
            embed_base_url:data.embed_base_url,
            embed_token:data.embed_token,
            model_name:data.model_name,
            model_base_url:data.model_base_url,
            model_token:data.model_token
        })
        console.log(response,"response");
        
        return response
    } catch (error) {
        return error
    }
}

export const uploadFiles=async(files)=>{
    try {
        const formData = new FormData();
        files.forEach((file) => {
            formData.append('files', file);
        });
        const response=await axios.post(`${api_url}/v2/rag/upload_pdfs`,formData,{
            headers: {
              'Content-Type': 'multipart/form-data'
            }
        })
        console.log(response,"response");
        
        return response
    } catch (error) {
        return error
    }
}

export const generateEmbeddings=async()=>{
    try {
        const response=await axios.post(`${api_url}/v2/rag/generate-embedding`)
        console.log(response,"response");
        
        return response
    } catch (error) {
        return error
    }
}

export const staticEval=async()=>{
    try {
        const response=await axios.post(`${api_url}/v2/rag/bias-static-evaluation`)
        console.log(response,"response");
        
        return response
    } catch (error) {
        return error
    }
}


export const runQuery = async (
  queries,
  domain = "general",
  saveFormat = "both",
  outputDir = "results/dynamic_bias_evaluation"
) => {
  try {
    const response = await axios.post(
      `${api_url}/v2/rag/bias-dynamic-evaluation?queries=${queries}&domain=${domain}&save_format=${saveFormat}&output_dir=${outputDir}`
    );
    return response;
  } catch (error) {
    console.error("Error calling bias-dynamic-evaluation:", error);
    throw error.response?.data || error.message;
  }
};