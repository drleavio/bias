import React, { useEffect, useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../components/ui/tabs";
import { Badge } from "../components/ui/badge";
import useChatStore from "../store/useChatStore";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { runQuery } from "../services/apiservice";
import { Loader2 } from "lucide-react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "../components/ui/select";
import BiasDashboard from "../component/BiasDashboard";
import Modal from "../component/Modal";
import BiasData from "../component/BiasData";


const SecondPage = () => {
  const { addChat, updateLastChat,inputOutput } = useChatStore();
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState("medical");
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [data,setData]=useState([])
 React.useEffect(() => {
        fetch("/data/query.json")
            .then((response) => response.json())
            .then((data) => {
                console.log("Fetched audit data:", data);
                setData(data);
            })
            .catch((error) => console.error("Error fetching audit data:", error));
    }, []);
  // const handleSend = async () => {

  //   if (query.trim() === "") return;
  //   addChat({ query, response: "", loading: true });
  //   setQuery("");

  //   try {
  //       setLoading(true);
  //     const response = await runQuery(query,domain);
  //     console.log(response.data, "response");

  //     if (response?.data) {
  //       updateLastChat({
  //         response: response.data,
  //         loading: false,
  //       });
  //     } else {
  //       updateLastChat({
  //         response: "Something went wrong",
  //         loading: false,
  //       });
  //     }
  //   } catch (err) {
  //     console.log("Error:", err);
  //     updateLastChat({
  //       response: "Error fetching response",
  //       loading: false,
  //     });
  //   }finally{
  //       setLoading(false)
  //   }
  // };
  const handleSend = async () => {
  setLoading(true);
  try {
    if (query.trim() === "") return;

    // filter inside the `result` array
    const response = data.result.filter(
      (obj) => obj.query.toLowerCase().trim() === query.toLowerCase().trim()
    );

    console.log(response,"response");

    addChat({
      query: query,
      response: response ? response : "No match found",
    });
    console.log(inputOutput);
    setQuery("")
    
  } catch (error) {
    console.error("Error in handleSend:", error);
  } finally {
    setLoading(false);
  }
};

  return (
   <div className="w-full h-screen overflow-y-auto bg-gray-50 p-6">
     <div className="absolute z-100 top-0 left-1/2 transform -translate-x-1/2 bg-black text-green-800 px-4 shadow-md flex w-full">
                <p className="marquee text-white text-sm py-2">
                  This is a demo link. To experience the complete functionality, please request a full demo of our pipeline, where you can upload and explore with your own data and model
                </p>
            </div>
  {/* Header */}
  <div className="bg-gradient-to-r from-cyan-500 to-teal-400 rounded-2xl p-6 text-white shadow-md mt-5">
    <h1 className="text-2xl font-bold flex items-center gap-2">
      Bias Analysis Dashboard
    </h1>
    <p className="text-sm opacity-90">
      Comprehensive analysis of content bias assessment
    </p>
    <div className="mt-2 text-sm">
      Analysis Date: <span className="font-semibold">{new Date().toDateString()}</span> |
      Status:{" "}
      <Badge className="bg-green-100 text-green-700 hover:bg-green-200">
        BALANCED
      </Badge>
    </div>

    {/* Domain Select */}
    <div className="mt-4 flex gap-2">
      <Select value={domain} onValueChange={(value) => setDomain(value)}>
        <SelectTrigger className="w-[180px] bg-white text-black">
          <SelectValue placeholder="Select Domain" />
        </SelectTrigger>
        {/* 'medical', 'finance','technology','economics','management','healthcare','education','legal','environment','manufacturing','agriculture','political','journalism','social_issues','social_fairness','history' */}
        <SelectContent>
          {/* <SelectItem value="general">General</SelectItem> */}
          <SelectItem value="medical">medical</SelectItem>
          {/* <SelectItem value="finance">finance</SelectItem>
          <SelectItem value="technology">Technology</SelectItem>
          <SelectItem value="economics">economics</SelectItem>
            <SelectItem value="management">management</SelectItem> */}
            <SelectItem value="healthcare">healthcare</SelectItem>
            {/* <SelectItem value="education">education</SelectItem>
            <SelectItem value="legal">legal</SelectItem>
            <SelectItem value="environment">environment</SelectItem>
             <SelectItem value="manufacturing">manufacturing</SelectItem>
              <SelectItem value="agriculture">agriculture</SelectItem>
               <SelectItem value="political">political</SelectItem>
                <SelectItem value="journalism">journalism</SelectItem>
                 <SelectItem value="social_issues">social issues</SelectItem>
                  <SelectItem value="social_fairness">social fairness</SelectItem>
                   <SelectItem value="history">history</SelectItem> */}
        </SelectContent>
      </Select>
      <Modal open={open} setOpen={setOpen} />
      {/* <Button onClick={()=>setOpen(true)}>Upload Pdf</Button> */}
      <Button>Upload Pdf</Button>
    </div>

    {/* Query Input */}
    <div className="mt-4 flex gap-2">
      <Input
        type="text"
        onChange={(e) => setQuery(e.target.value)}
        value={query}
        placeholder="Enter your query..."
      />
      <Button disabled={loading} onClick={handleSend}>{
        loading ?<>
              <Loader2 className="animate-spin w-4 h-4" />
              sending...
            </> : "Send"
        }</Button>
    </div>
  </div>

  {/* Tabs */}
  <Tabs defaultValue="overview" className="mt-4">
    <TabsList className="bg-gray-300 backdrop-blur-md p-1 rounded-xl">
      <TabsTrigger value="overview" className="text-white data-[state=active]:bg-white data-[state=active]:text-cyan-600">
        Queries
      </TabsTrigger>
      
      <TabsTrigger value="analysis" className="text-white data-[state=active]:bg-white data-[state=active]:text-cyan-600">
        Advanced Analysis
      </TabsTrigger>
     
    </TabsList>

    {/* Overview Tab */}
    <TabsContent value="overview" className="mt-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Cards (Overall Assessment, Key Bias Indicators, etc.) */}
        {/* Keep as-is */}
      </div>

      {/* Q&A Section */}
      <div className="w-full mt-4 flex items-center justify-center">
        <div className="w-full p-4 rounded-lg">
          {inputOutput.length > 0 ?
            inputOutput.map((item, index) => (
              <div key={index} className="mb-4 p-4 bg-white rounded-lg shadow flex flex-col">
                <p className="text-gray-800">
                  <span className="font-semibold">Q:</span> {item.query}
                </p>
                {item.loading ? (
                  <p className="text-blue-500 mt-2">Loading...</p>
                ) : (
                  <div className="mt-2 overflow-auto">
                    <BiasDashboard datas={item.response} />
                  </div>
                )}
              </div>
            )):<div className="text-gray-500">No queries yet. Please enter a query above.</div>}
        </div>
      </div>
    </TabsContent>

    {/* Other Tabs */}
   
    <TabsContent value="analysis">
      <BiasData/>
    </TabsContent>
    
  </Tabs>
</div>

  );
};

export default SecondPage;
