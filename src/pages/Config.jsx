import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Loader2 } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "../components/ui/card";
import React, { useContext, useState } from "react";
// import { configSetup } from "../services/apiservice";
import { toast } from "sonner"
import StoreContext from "../store/useStore";

const Config = () => {
  const [config, setConfig] = useState({
    embed_model_name: "nomic-embed-text:latest",
    embed_base_url: "http://76.66.207.49:44090",
    embed_token: "505d50582bdfbe4711ee4f90e80d1f0bd52968417d679eda2ca415952019d8e1",
    model_name: "qwen2.5:7b",
    model_base_url: "http://76.66.207.49:44090",
    model_token: "505d50582bdfbe4711ee4f90e80d1f0bd52968417d679eda2ca415952019d8e1",
  });
  const {next,setCount}=useContext(StoreContext)
  const [configSaved, setConfigSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setConfig((prev) => ({ ...prev, [name]: value }));
  };

  // const handleSubmit = async(e) => {
  //   e.preventDefault();
  //  try {
  //   setLoading(true)
  //    const response=await configSetup(config);
  //   console.log(response,"response");
    
   
  //   if(response.data.message==="Pipeline initialized successfully"){
  //       console.log("success");
  //       toast.success(response.data.message || "config setup successfull")
  //       setConfigSaved(true);
  //       setCount(prev=>prev+1);
  //   }
  //  } catch (error) {
  //        toast.error(error || "Something went wrong")
  //       console.log(error,"error");  
  //  }finally{
  //   setLoading(false)
  //  }
    
  // };

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    setLoading(true);

    // wait for 2 seconds
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // simulate response
    const response = { data: { message: "Config setup successful" } };

    console.log(response, "response");

    toast.success(response.data.message || "Config setup successful");
    setConfigSaved(true);
    setCount((prev) => prev + 1);
  } catch (error) {
    toast.error(error?.message || "Something went wrong");
    console.log(error, "error");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="h-screen w-full bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-6 overflow-y-hidden">
       <div className="absolute top-0 left-1/2 transform -translate-x-1/2 bg-black text-green-800 px-4 shadow-md flex w-full">
                <p className="marquee text-white text-sm py-2">
                  This is a demo link. To experience the complete functionality, please request a full demo of our pipeline, where you can upload and explore with your own data and model
                </p>
            </div>
      <Card className="w-full max-w-3xl shadow-lg rounded-2xl border">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold text-gray-800">
            Configuration Settings
          </CardTitle>
          <CardDescription className="text-gray-500">
            Enter your model and embedding configuration details below.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="grid gap-6">
            {/* First Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="embed_model_name">Embed Model Name</Label>
                <Input
                  id="embed_model_name"
                  name="embed_model_name"
                  type="text"
                  value={config.embed_model_name}
                  onChange={handleChange}
                  placeholder="e.g. text-embedding-ada-002"
                  readOnly
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="embed_base_url">Embed Base URL</Label>
                <Input
                  id="embed_base_url"
                  name="embed_base_url"
                  type="text"
                  value={config.embed_base_url}
                  onChange={handleChange}
                  placeholder="https://api.embedding.com"
                  readOnly
                />
              </div>
            </div>

            {/* Second Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="embed_token">Embed Token</Label>
                <Input
                  id="embed_token"
                  name="embed_token"
                  type="password"
                  value={config.embed_token}
                  onChange={handleChange}
                  placeholder="**********"
                  readOnly
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="model_name">Model Name</Label>
                <Input
                  id="model_name"
                  name="model_name"
                  type="text"
                  value={config.model_name}
                  onChange={handleChange}
                  placeholder="e.g. gpt-4"
                  readOnly
                />
              </div>
            </div>

            {/* Third Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="model_base_url">Model Base URL</Label>
                <Input
                  id="model_base_url"
                  name="model_base_url"
                  type="text"
                  value={config.model_base_url}
                  onChange={handleChange}
                  placeholder="https://api.model.com"
                  readOnly
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="model_token">Model Token</Label>
                <Input
                  id="model_token"
                  name="model_token"
                  type="password"
                  value={config.model_token}
                  onChange={handleChange}
                  placeholder="**********"
                  readOnly
                />
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex justify-end mt-3">
             <Button
        disabled={
          loading ||
          !config.embed_base_url ||
          !config.embed_model_name ||
          !config.embed_token ||
          !config.model_base_url ||
          !config.model_name ||
          !config.model_token
        }
        type="submit"
        className="px-6 bg-black text-white flex items-center gap-2"
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin w-4 h-4" />
            Saving...
          </>
        ) : (
          "Save Configuration"
        )}
      </Button>
          </CardFooter>
        </form>
        <div className="w-full flex items-center justify-end px-6">
            {/* <Button disabled className="text-gray-800 bg-gray-300 px-4">Back</Button> */}
            <Button variant="ghost" className="text-white bg-black px-6" disabled={!configSaved} onClick={()=>next()}>Next</Button>
        </div>
      </Card>
    </div>
  );
};

export default Config;
