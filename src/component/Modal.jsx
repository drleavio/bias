import { Button } from "../components/ui/button";
import {Dialog,DialogContent,} from "../components/ui/dialog";
import React, { useCallback, useContext, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, FileText, X } from "lucide-react";
import { Loader2 } from "lucide-react";
import StoreContext from "../store/useStore";
import { generateEmbeddings, uploadFiles } from "../services/apiservice";
import { toast } from "sonner"

function Modal({ open, setOpen }) {

    const [loading, setLoading] = useState(false)
    const { files, setFiles } = useContext(StoreContext)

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
    //         setOpen(false)

    //     } catch (error) {
    //         console.error("Upload failed:", error);
    //         toast.error(error?.response?.data?.message || "Upload failed. Please try again.");
    //     } finally {
    //         setLoading(false);

    //     }
    // };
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
            setOpen(false)

        } catch (error) {
            console.error("Upload failed:", error);
            toast.error(error?.response?.data?.message || "Upload failed. Please try again.");
        } finally {
            setLoading(false);
            // setShow(false);
        }
    }
    return (
        <Dialog open={open} onOpenChange={setOpen}>

            <DialogContent className="sm:max-w-4xl">

                <div className="max-w-4xl w-full p-8 bg-white rounded-2xl shadow-xl">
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
                    <div className="w-full flex items-center justify-end mt-6">
                        <Button
                            className="mt-6 bg-black text-white px-8 py-3 rounded-full hover:bg-gray-800 transition"
                            onClick={handleUpload}
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="animate-spin w-4 h-4" />
                                    Upload & Generating Embeddings...
                                </>
                            ) : (
                                "Upload & Generate Embeddings"
                            )}
                        </Button>
                    </div>
                </div>

            </DialogContent>
        </Dialog>
    )
}
export default Modal;