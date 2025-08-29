import { createContext, useEffect, useState } from "react";

const StoreContext = createContext();

export const StoreProvider = ({ children }) => {

    const [showConfig, setShowConfig] = useState(() => {
        const val = localStorage.getItem("showConfig");
        return val ? JSON.parse(val) : true
    })

    const [step, setStep] = useState(() => {
        const val = localStorage.getItem("step");
        return val ? Number(val) : 1;
    });

    const [count, setCount] = useState(() => {
        const data = localStorage.getItem("count");
        return data ? Number(data) : 1
    })

    const [uploaded, setUploaded] = useState(() => {
        const data = localStorage.getItem("uploaded");
        return data ? JSON.parse(data) : false
    })
    useEffect(() => {
        localStorage.setItem("uploaded", JSON.stringify(uploaded));
    }, [uploaded])

    useEffect(() => {
        localStorage.setItem("count", count.toString());
    })

    useEffect(() => {
        console.log("Saving step:", step);
        localStorage.setItem("step", step.toString());
    }, [step]);



    useEffect(() => {
        localStorage.setItem("showConfig", JSON.stringify(showConfig))
    }, [showConfig])

    const next = () => {
        setStep((prev) => prev + 1)
    }

    const back = () => {
        setStep((prev) => prev > 1 ? prev - 1 : prev)
    }

    const [files, setFiles] = useState(["sample.pdf",]);

    return <StoreContext.Provider value={{ showConfig, setShowConfig, step, setStep, next, back, files, setFiles, count, setCount, uploaded, setUploaded }}>
        {children}
    </StoreContext.Provider>
}

export default StoreContext;