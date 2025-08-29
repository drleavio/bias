import React, { useCallback, useContext, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, FileText, X } from "lucide-react";
import { Button } from "../components/ui/button";
import { Loader2 } from "lucide-react";
import StoreContext from "../store/useStore";
import { generateEmbeddings, staticEval, uploadFiles } from "../services/apiservice";
import { toast } from "sonner"


const UploadPage = () => {

    const [loading, setLoading] = useState(false)
    // const [loadEval, setLoadEval] = useState(false)
    const { setShowConfig, files, setFiles, count, uploaded, setUploaded } = useContext(StoreContext)
    const [show, setShow] = useState(false)


    const onDrop = useCallback((acceptedFiles) => {
        const pdfs = acceptedFiles.filter((file) =>
            file.type === "application/pdf"
        );
        setFiles((prev) => [...prev, ...pdfs]);
    }, []);

    const removeFile = (name) => {
        setFiles((prev) => prev.filter((file) => file.name !== name));
    };

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { "application/pdf": [".pdf"] },
        multiple: true,
    });

    // const handleUpload = async () => {
    //     if (files.length === 0) {
    //         toast.error("Please upload at least one PDF file.");
    //         return;
    //     }

    //     try {
    //         setLoading(true);
    //         setShow(true);
    //         const uploadRes = await uploadFiles(files);
    //         console.log(uploadRes.data.message, "upload response");

    //         if (uploadRes?.data?.message !== "PDFs uploaded successfully") {
    //             toast.error(uploadRes?.data?.message || "Something went wrong while uploading");
    //             return;
    //         }

    //         toast.success(uploadRes.data.message || "PDF uploaded successfully");
    //         const embeddingRes = await generateEmbeddings();
    //         console.log(embeddingRes, "embedding response");

    //         if (!embeddingRes?.data?.message) {
    //             toast.error("Failed to generate embeddings");
    //             return;
    //         }

    //         toast.success(embeddingRes.data.message || "Embeddings generated successfully");
    //         setUploaded(true)

    //     } catch (error) {
    //         console.error("Upload failed:", error);
    //         toast.error(error?.response?.data?.message || "Upload failed. Please try again.");
    //     } finally {
    //         setLoading(false);
    //         setShow(false);
    //     }
    // };

    // const staticeval = async () => {
    //     try {
    //         setLoadEval(true);
    //         const staticEvalRes = await staticEval();
    //         console.log(staticEvalRes, "staticEval response");

    //         if (staticEvalRes?.data?.message) {
    //             toast.success(staticEvalRes.data.message || "Static evaluation completed successfully");
    //             setShowConfig(false);
    //         } else {
    //             toast.error("Failed to complete static evaluation");
    //         }
    //     } catch (error) {
    //         toast.error(error?.response?.data?.message || "Static evaluation failed. Please try again.");
    //         console.error("Static evaluation failed:", error);
    //     } finally {
    //         setLoadEval(false);
    //     }
    // }

    const handleUpload=async()=>{
        if (files.length === 0) {
            toast.error("Please upload at least one PDF file.");
            return;
        }

        try {
            setLoading(true);
            // setShow(true);
            await new Promise((resolve) => setTimeout(resolve, 2000));

            toast.success("PDF uploaded successfully");
            await new Promise((resolve) => setTimeout(resolve, 2000));
            toast.success("Embeddings generated successfully");
            setUploaded(true)
            setShowConfig(false);

        } catch (error) {
            console.error("Upload failed:", error);
            toast.error(error?.response?.data?.message || "Upload failed. Please try again.");
        } finally {
            setLoading(false);
            // setShow(false);
        }
    }


    return (
        <div className="w-full h-screen flex items-center justify-center bg-gray-50">
            {/* {
                show && <div className="absolute top-0 left-1/2 transform -translate-x-1/2 bg-green-100 text-green-800 px-4 py-2 shadow-md flex w-full">
                    <span className="w-[75%]">Static evaluation is running it may take time upto 20 minutes so Please rest assured!</span>
                    <span className="flex items-center justify-end w-[25%]" onClick={() => setShow(false)}><X className="w-5 h-5" /></span>
                </div>
            } */}

            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 bg-black text-green-800 px-4 shadow-md flex w-full">
                <p className="marquee text-white text-sm py-2">
                  This is a demo link. To experience the complete functionality, please request a full demo of our pipeline, where you can upload and explore with your own data and model
                </p>
            </div>
            <div className="max-w-4xl w-full p-8 bg-white border rounded-2xl shadow-xl">
                <div
                    {...getRootProps()}
                    className={`border-2 border-dashed rounded-xl p-12 flex flex-col items-center justify-center cursor-pointer transition 
            ${isDragActive ? "border-blue-500 scale-105 transition-all bg-blue-50" : "border-gray-300"}`}
                >
                    {/* <input {...getInputProps()} /> */}
                    <Upload className="w-12 h-12 text-blue-500 mb-4" />
                    {isDragActive ? (
                        <p className="text-blue-600 font-medium">
                            Drop your PDF files here...
                        </p>
                    ) : (
                        <p className="text-gray-600">
                            Drag & drop your <span className="font-semibold">PDFs</span> here,
                            or <span className="text-blue-500 underline">click to browse</span>
                        </p>
                    )}
                </div>

                {files.length > 0 && (
                    <div className="mt-6">
                        <h2 className="text-lg font-semibold text-gray-800 mb-3">
                            Uploaded PDFs
                        </h2>
                        <ul className="space-y-3">
                            {files.map((file) => (
                                <li
                                    key={file}
                                    className="flex items-center justify-between bg-gray-100 p-3 rounded-lg shadow-sm"
                                >
                                    <div className="flex items-center gap-3">
                                        <FileText className="text-red-500 w-6 h-6" />
                                        <span className="text-gray-800 font-medium">
                                            {file}
                                        </span>
                                    </div>
                                    <button
                                        // onClick={() => removeFile(file)}
                                        className="text-gray-500 hover:text-red-500 transition"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
                <div className="w-full flex items-center justify-end gap-3 mt-6">
                    {
                        !uploaded ? <Button
                            className=" bg-black text-white px-8 py-3 rounded-full hover:bg-gray-800 transition"
                            onClick={handleUpload}
                            disabled={loading || !files.length || uploaded}
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="animate-spin w-4 h-4" />
                                    Upload & Generating Embeddings...
                                </>
                            ) : (
                                "Upload & Generate Embeddings"
                            )}
                        </Button> : uploaded && count > 1 ? <Button disabled={!uploaded} onClick={() => setShowConfig(false)} className=" bg-green-600 text-white px-8 py-3 rounded-full hover:bg-gray-800 transition">
                            skip Static Evaluation
                        </Button> : null
                    }
                    {/* {
                        <Button disabled={!uploaded} className={"bg-black text-white px-8 py-3 rounded-full hover:bg-gray-800 transition"} onClick={() => staticeval()}>{

                            loadEval ? <>
                                <Loader2 className="animate-spin w-4 h-4" />
                                Running Static Evaluation...
                            </> : "Run Static Evaluation & Next"}
                        </Button>
                    } */}

                </div>
            </div>
        </div>

    );
};

export default UploadPage;
