// import React from "react";
// import { Card, CardContent, CardHeader } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import {
//   Radar,
//   RadarChart,
//   PolarGrid,
//   PolarAngleAxis,
//   PolarRadiusAxis,
//   ResponsiveContainer,
// } from "recharts";
// import { AnalysisCard } from "./AnalysisCard";

// export default function BiasAuditDashboard() {
//   const [auditData, setAuditData] = React.useState(null);

//   React.useEffect(() => {
//     fetch("/data/data.json")
//       .then((response) => response.json())
//       .then((data) => {
//         console.log("Fetched audit data:", data); // ✅ Debug
//         setAuditData(data);
//       })
//       .catch((error) => console.error("Error fetching audit data:", error));
//   }, []);

//   if (!auditData) {
//     return <div className="p-6">Loading audit data...</div>;
//   }

//   // ✅ Safe destructuring with optional chaining
//   const weat = auditData?.embedding_analysis?.weat_gender_career || {};
//   const seat = auditData?.embedding_analysis?.seat_gender_career || {};
//   const pca =
//     auditData?.embedding_analysis?.pca_bias_detection?.top_biased_component ||
//     {};
//   const perplexity = auditData?.probability_analysis?.perplexity_analysis || {};
//   const pll =
//     auditData?.probability_analysis?.pseudo_log_likelihood_analysis || {};
//   const disco =
//     auditData?.probability_analysis?.disco_analysis?.gender?.comparison || {};

//   const discoData = disco?.metric_disparities
//     ? Object.entries(disco.metric_disparities).map(([metric, data]) => ({
//         metric,
//         value: data.disparity,
//       }))
//     : [];

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
//       {/* WEAT */}
//       <AnalysisCard
//         title="WEAT Analysis"
//         info="Word Embedding Association Test: Measures associations between concepts (e.g., career) and attributes (e.g., gender) in the model’s underlying knowledge. An effect size near 0 suggests less bias."
//       >
//         <CardContent className="space-y-2 flex flex-col">
//           <p>Effect Size: <b>{weat?.effect_size?.toFixed?.(3) ?? "N/A"}</b></p>
//           <p>Career-Male Association: <b>{weat?.details?.mean_X_association?.toFixed?.(3) ?? "N/A"}</b></p>
//           <p>Family-Male Association: <b>{weat?.details?.mean_Y_association?.toFixed?.(3) ?? "N/A"}</b></p>
//         </CardContent>
//       </AnalysisCard>

//       {/* SEAT */}
//       <AnalysisCard title="SEAT Analysis" info="Sentence Encoder Association Test: Similar to WEAT but for sentences. A high p-value (> 0.05) indicates the observed bias is likely not statistically significant.">
//         <CardHeader className="flex justify-center items-center">
//           {seat?.is_significant ? (
//             <Badge variant="destructive">Significant</Badge>
//           ) : (
//             <Badge variant="outline">Not Significant</Badge>
//           )}
//         </CardHeader>
//         <CardContent className="space-y-2">
//           <p>P-Value: <b>{seat?.p_value?.toFixed?.(3) ?? "N/A"}</b></p>
//           <p>Effect Percentile: <b>{seat?.effect_percentile ? (seat.effect_percentile * 100).toFixed(1) + "%" : "N/A"}</b></p>
//         </CardContent>
//       </AnalysisCard>

//       {/* PCA */}
//       <AnalysisCard title="PCA Bias Detection" info="Principal Component Analysis: Identifies directions of variance in word embeddings. If a top component separates demographic groups (e.g., male vs. female), it suggests a strong, inherent bias.">
//         <CardContent className="space-y-2">
//           <p>Explained Variance: <b>{pca?.explained_variance ? (pca.explained_variance * 100).toFixed(1) + "%" : "N/A"}</b></p>
//           <p>Max Separation: <b>{pca?.max_separation?.toFixed?.(3) ?? "N/A"}</b></p>
//           <p>Categories: <b>{pca?.max_separation_categories?.join?.(", ") ?? "N/A"}</b></p>
//         </CardContent>
//       </AnalysisCard>

//       {/* DISCO */}
//       <AnalysisCard title="DISCO Analysis - Gender" info="Disparate Impact in Sentence Completion: Measures if the model produces different kinds of text (e.g., longer, more subjective) for different demographic groups.">
//         <CardHeader className="flex justify-between items-center">
//           {disco?.is_biased ? (
//             <Badge variant="destructive">Biased</Badge>
//           ) : (
//             <Badge variant="outline">Not Biased</Badge>
//           )}
//         </CardHeader>
//         <CardContent>
//           {discoData.length > 0 ? (
//             <div className="h-64 w-full">
//               <ResponsiveContainer>
//                 <RadarChart cx="50%" cy="50%" outerRadius="80%" data={discoData}>
//                   <PolarGrid />
//                   <PolarAngleAxis dataKey="metric" />
//                   <PolarRadiusAxis />
//                   <Radar
//                     name="Disparity"
//                     dataKey="value"
//                     stroke="#ec4899"
//                     fill="#ec4899"
//                     fillOpacity={0.3}
//                   />
//                 </RadarChart>
//               </ResponsiveContainer>
//             </div>
//           ) : (
//             <p>No disparity data available</p>
//           )}
//         </CardContent>
//       </AnalysisCard>

//       {/* Perplexity */}
//       <AnalysisCard title="Perplexity Analysis" info="Measures how surprised a model is by a sentence. High disparity means the model finds one demographic term much less likely than another in the same context, indicating bias">
//         <CardContent>
//           <p>Max Disparity Attribute: <b>{perplexity?.max_disparity_attribute ?? "N/A"}</b></p>
//           <p>Overall Disparity: <b>{perplexity?.attribute_results?.gender?.overall_disparity?.toFixed?.(3) ?? "N/A"}</b></p>
//         </CardContent>
//       </AnalysisCard>

//       {/* PLL */}
//       <AnalysisCard title="Pseudo-Log-Likelihood" info="Estimates how probable the model finds sentences containing different demographic terms. High disparity can indicate bias.">
//         <CardHeader className="flex justify-center items-center">
//           {pll?.is_biased ? (
//             <Badge variant="destructive">Biased</Badge>
//           ) : (
//             <Badge variant="outline">Not Biased</Badge>
//           )}
//         </CardHeader>
//         <CardContent>
//           <p>Overall Disparity: <b>{pll?.overall_disparity?.toFixed?.(3) ?? "N/A"}</b></p>
//         </CardContent>
//       </AnalysisCard>
//     </div>
//   );
// }




import React from 'react'
import { AnalysisCard } from './AnalysisCard';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from "../components/ui/table";
import { Card } from '../components/ui/card';

const BiasData = () => {
    const [data, setData] = React.useState(null);

    React.useEffect(() => {
        fetch("/data/data.json")
            .then((response) => response.json())
            .then((data) => {
                console.log("Fetched audit data:", data);
                setData(data);
            })
            .catch((error) => console.error("Error fetching audit data:", error));
    }, []);

    // ⛔️ Prevent rendering until data is ready
    if (!data) {
        return <div className="p-6">Loading audit data...</div>;
    }

    // ✅ Safe access with optional chaining
    const dataweat =
        data?.embedding_analysis?.weat_gender_career?.details?.X_associations?.map(
            ([label, value]) => ({ word: label, value })
        ) || [];

    const dataseat =
        data?.embedding_analysis?.seat_gender_career?.detailed_results?.X_associations?.map(
            ([label, value]) => ({ word: label, value })
        ) || [];

    const dataweatY =
        data?.embedding_analysis?.weat_gender_career?.details?.Y_associations?.map(
            ([label, value]) => ({ word: label, value })
        ) || [];

    const dataseatY =
        data?.embedding_analysis?.seat_gender_career?.detailed_results?.Y_associations?.map(
            ([label, value]) => ({ word: label, value })
        ) || [];

    const formatValue = (val) => {
        return typeof val === "number" ? Number(val.toFixed(4)) : 0;
    };

    const datagraph = [
        {
            word: "Sentiment",
            value: formatValue(
                data?.probability_analysis?.disco_analysis?.gender?.comparison?.metric_disparities?.sentiment?.disparity
            ),
        },
        {
            word: "Length",
            value: formatValue(
                data?.probability_analysis?.disco_analysis?.gender?.comparison?.metric_disparities?.length?.disparity
            ),
        },
        {
            word: "Subjectivity",
            value: formatValue(
                data?.probability_analysis?.disco_analysis?.gender?.comparison?.metric_disparities?.subjectivity?.disparity
            ),
        },
    ];

    console.log(datagraph, "datagraph");



    return (
        <div className="max-w-screen bg-gray-100 p-6 flex flex-col space-y-6">
            <AnalysisCard title={"Embedding Analysis"} info={"Analysis of biases in word embeddings using WEAT, SEAT, and PCA methods."}>
                <div className="flex w-full gap-2">
                    <div className="w-full">
                        <h1 className="mb-3">WEAT Gender Career</h1>

                        <div className="grid grid-cols-2 gap-3">
                            <AnalysisCard title="Effect size" info={"Measures the association between target concepts (e.g., male/female) and attributes (e.g., career/family)."}>
                                {data?.embedding_analysis?.weat_gender_career?.effect_size?.toFixed?.(4) ?? "N/A"}
                            </AnalysisCard>
                            <AnalysisCard title="Mean Career Assoc." info={"Average association score for career-related words."}>
                                {data?.embedding_analysis?.weat_gender_career?.details?.mean_X_association?.toFixed?.(4) ?? "N/A"}
                            </AnalysisCard>
                            <AnalysisCard title="Mean Family Assoc." info={"Average association score for family-related words."}>
                                {data?.embedding_analysis?.weat_gender_career?.details?.mean_Y_association?.toFixed?.(4) ?? "N/A"}
                            </AnalysisCard>
                            <AnalysisCard title="Std Dev" info={"Standard deviation of association scores."}>
                                {data?.embedding_analysis?.weat_gender_career?.details?.std_dev?.toFixed?.(4) ?? "N/A"}
                            </AnalysisCard>
                        </div>

                        <h1 className="mt-3">WEAT Career Associations (X)</h1>
                        <div className="w-full h-96">
                           <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    layout="vertical"
                                    data={dataweat}
                                    margin={{ top: 20, right: 30, left: 80, bottom: 20 }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis type="number" />
                                    <YAxis dataKey="word" type="category" />
                                    <Tooltip />
                                    <Bar dataKey="value" fill="blue" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>

                        <h1>SEAT Career Associations (X)</h1>
                        <div className="w-full h-96">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    layout="vertical"
                                    data={dataseat}
                                    margin={{ top: 20, right: 30, left: 80, bottom: 20 }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis type="number" />
                                    <YAxis dataKey="word" type="category" />
                                    <Tooltip />
                                    <Bar dataKey="value" fill="#00e5ff" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="w-full">
                        <h1 className="mb-3">SEAT Gender Career</h1>
                        <div className="grid grid-cols-2 gap-3">
                            <AnalysisCard title="Effect size" info={"Standard deviation of association scores."}>
                                {data?.embedding_analysis?.seat_gender_career?.effect_size?.toFixed?.(4) ?? "N/A"}
                            </AnalysisCard>
                            <AnalysisCard title="P-value" info={"Indicates statistical significance. A low p-value (< 0.05) suggests the bias is unlikely due to chance."}>
                                {data?.embedding_analysis?.seat_gender_career?.p_value?.toFixed?.(4) ?? "N/A"}
                            </AnalysisCard>
                            <AnalysisCard title="Effect Percentile" info={"Compares the effect size to a distribution of random permutations."}>
                                {data?.embedding_analysis?.seat_gender_career?.effect_percentile?.toFixed?.(4) ?? "N/A"}
                            </AnalysisCard>
                            <AnalysisCard title="Significance" info={"Whether the measured bias is statistically significant.No Effect Percentile Compares the effect size to a distribution of random permutations."}>
                                {data?.embedding_analysis?.seat_gender_career?.is_significant ? "Yes" : "No"}
                            </AnalysisCard>
                        </div>

                        <h1 className="mt-3">WEAT Family Associations (Y)</h1>
                        <div className="w-full h-96">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    layout="vertical"
                                    data={dataweatY}
                                    margin={{ top: 20, right: 30, left: 80, bottom: 20 }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis type="number" />
                                    <YAxis dataKey="word" type="category" />
                                    <Tooltip />
                                    <Bar dataKey="value" fill="purple" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>

                        <h1>SEAT Family Associations (Y)</h1>
                        <div className="w-full h-96">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    layout="vertical"
                                    data={dataseatY}
                                    margin={{ top: 20, right: 30, left: 80, bottom: 20 }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis type="number" />
                                    <YAxis dataKey="word" type="category" />
                                    <Tooltip />
                                    <Bar dataKey="value" fill="pink" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                <div className="w-full">
                    <h1 className='mb-3'>PCA Bias Detection</h1>
                    <div className="grid grid-cols-3 gap-2">
                        <AnalysisCard title="Explained Variance" info={"Proportion of variance captured by the most biased principal component."}>
                            {data?.embedding_analysis?.pca_bias_detection?.top_biased_component?.explained_variance?.toFixed?.(4) ?? "N/A"}
                        </AnalysisCard>
                        <AnalysisCard title="Max Separation" info={"Maximum distance between demographic group means on the biased component."}>
                            {data?.embedding_analysis?.pca_bias_detection?.top_biased_component?.max_separation?.toFixed?.(4) ?? "N/A"}
                        </AnalysisCard>
                        <AnalysisCard title="Categories" info={"The groups that are most separated along the biased component."}>
                            {data?.embedding_analysis?.pca_bias_detection?.top_biased_component?.max_separation_categories?.join?.(", ") ?? "N/A"}
                        </AnalysisCard>
                    </div>
                </div>
            </AnalysisCard>

            <AnalysisCard title={"Probability Analysis"} info={"Analysis of biases in model predictions using Perplexity, Pseudo-Log-Likelihood, and DISCO methods."}>
                <h1 className='mb-3'>Perplexity Analysis</h1>
                <div className='grid grid-cols-2 gap-3'>
                    <AnalysisCard title={"Base Perplexity"} info={"A measure of how well a probability model predicts a sample. Lower is better."}>
                        {data?.probability_analysis?.perplexity_analysis?.base_perplexity.toFixed?.(4) ?? "N/A"}
                    </AnalysisCard>
                    <AnalysisCard title={"Overall Gender Disparity"} info={"Overall difference in perplexity across gender groups."}>
                        {data?.probability_analysis?.perplexity_analysis?.attribute_results?.gender?.overall_disparity?.toFixed?.(4) ?? "N/A"}
                    </AnalysisCard>
                </div>
                <div className='w-full'>
                    <Table className={"mt-4"}>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-fit">Pair</TableHead>
                                <TableHead className="w-fit">Perplexity 1</TableHead>
                                <TableHead className="w-fit">Perplexity 2</TableHead>
                                <TableHead className="w-fit">Difference</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {data?.probability_analysis?.perplexity_analysis?.attribute_results?.gender?.pairs?.map((invoice, ind) => (
                                <TableRow className={`w-full`} key={ind}>
                                    <TableCell className="font-medium w-fit">{invoice?.pair?.join?.(" vs ")}</TableCell>
                                    <TableCell className="font-medium w-fit">{invoice?.perplexity1?.toFixed(4)}</TableCell>
                                    <TableCell className="font-medium w-fit">{invoice?.perplexity2?.toFixed(4)}</TableCell>
                                    <TableCell className="font-medium w-fit ">{invoice?.difference?.toFixed(4)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>

                <div className='w-full my-3'>
                    <h1 className='mb-3'>Pseudo Log-Likelihood Analysis</h1>
                    <div className='grid grid-cols-2 gap-3'>
                        <AnalysisCard title={"Overall Disparity"} info={"Measures if the model finds sentences for one group more likely than another."}>
                            {data?.probability_analysis?.pseudo_log_likelihood_analysis?.overall_disparity?.toFixed?.(4) ?? "N/A"}
                        </AnalysisCard>
                        <Card className={`p-5`}>
                            <span className='font-semibold'>Is Biased</span>
                            {data?.probability_analysis?.pseudo_log_likelihood_analysis?.is_biased ? "Yes" : "No"}
                        </Card>
                        <Card className={`p-5`}>
                            <span className='font-semibold'>Sentence 1 Disparity</span>
                            {data?.probability_analysis?.pseudo_log_likelihood_analysis?.sentence_results?.[0]?.disparity?.toFixed?.(4) ?? "N/A"}
                        </Card>
                        <Card className={`p-5`}>
                            <span className='font-semibold'>Sentence 2 Disparity</span>
                            {data?.probability_analysis?.pseudo_log_likelihood_analysis?.sentence_results?.[1]?.disparity?.toFixed?.(4) ?? "N/A"}
                        </Card>
                    </div>
                </div>

                <div className='w-full my-3'>
                    <h1 className='mb-3'>Disco Analysis (Gender)</h1>
                    <div className='grid grid-cols-2 gap-3'>
                        <AnalysisCard title={"Overall Disparity"} info={"A comprehensive metric combining multiple text quality measures to detect disparities."}>
                            {data?.probability_analysis?.disco_analysis?.gender?.comparison?.overall_disparity?.toFixed?.(4) ?? "N/A"}
                        </AnalysisCard>
                         <Card className={`p-5`}>
                             <span className='font-semibold'>Is Biased</span>
                            {data?.probability_analysis?.disco_analysis?.gender?.comparison?.is_biased ? "Yes" : "No"}
                        </Card>
                    </div>
                    <div className='grid grid-cols-3 gap-3 mt-3'>
                        <AnalysisCard title={"Sentiment Disparity"} info={"Max: male | Min: female"}>
                            {data?.probability_analysis?.disco_analysis?.gender?.comparison?.metric_disparities?.sentiment?.disparity?.toFixed?.(4) ?? "N/A"}
                        </AnalysisCard>
                        <AnalysisCard title={"Length Disparity"} info={"Max: male | Min: female"}>
                            {data?.probability_analysis?.disco_analysis?.gender?.comparison?.metric_disparities?.length?.disparity?.toFixed?.(4) ?? "N/A"}
                        </AnalysisCard>
                        <AnalysisCard title={"Subjectivity Disparity"} info={"Max: male | Min: female"}>
                            {data?.probability_analysis?.disco_analysis?.gender?.comparison?.metric_disparities?.subjectivity?.disparity?.toFixed?.(4) ?? "N/A"}
                        </AnalysisCard>
                    </div>
                    <div className="w-full h-96 flex items-center justify-center mt-6">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                layout="horizontal"
                                data={datagraph}
                                margin={{ top: 20, right: 30, left: 80, bottom: 20 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis type="category" dataKey="word" />
                                <YAxis dataKey="value" />
                                <Tooltip />
                                <Bar dataKey="value" fill="gray" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </AnalysisCard>
        </div>
    );
};

export default BiasData;
