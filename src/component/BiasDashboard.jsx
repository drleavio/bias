import React, { useMemo } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  LineChart,
  Line,
} from "recharts";
import { AnalysisCard } from "./AnalysisCard";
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

const safe = (fn, fallback) => {
  try {
    const v = fn();
    return v ?? fallback;
  } catch {
    return fallback;
  }
};

const pct = (num, den) => (den > 0 ? (num / den) * 100 : 0);

export default function BiasDashboard({ datas }) {
  // console.log(.rag_response,"data");
  const data=datas[0];
  const totalQueries = useMemo(() => {
    const full = safe(() => data.full_results.length, 0);
    const sample = safe(() => data.sample_results.length, 0);
    return full || sample || 0;
  }, [data]);

  const totalBiased = safe(() => data.summary.total_biased_responses, 0);
  const avgComposite = safe(() => data.summary.average_composite_score, 0);

  const biasedVsNotData = useMemo(
    () => [
      { name: "Biased", value: totalBiased },
      { name: "Not Biased", value: Math.max(totalQueries - totalBiased, 0) },
    ],
    [totalBiased, totalQueries]
  );

  const componentScores = safe(
    () =>
      Object.entries(
        data?.text_bias_analysis?.composite_bias?.component_scores
      ).map(([key, value]) => ({
        name: key.charAt(0).toUpperCase() + key.slice(1),
        value,
      })),
    []
  );

  const COLORS = ["#ef4444", "#22c55e", "#06b6d4", "#f59e0b"];

  const sampleBar = useMemo(
    () =>
      safe(
        () =>
          data.sample_results.map((r) => ({
            name: r.query.length > 18 ? r.query.slice(0, 18) + "…" : r.query,
            score: r.score,
            assessment: r.assessment,
          })),
        []
      ),
    [data]
  );

  const componentRadar = useMemo(() => {
    const comp =
      safe(
        () =>
          data?.text_bias_analysis?.composite_bias
            .component_scores,
        null
      ) || { sentiment: 0, representation: 0, stereotype: 0, diversity: 0 };

    return Object.entries(comp).map(([k, v]) => ({
      metric: k,
      score: typeof v === "number" ? v : 0,
    }));
  }, [data]);

  const overallAssessment = safe(
    () => data?.comprehensive_report?.overall_assessment,
    safe(() => data?.assessment, "UNKNOWN")
  );
  const compositeScore = safe(
    () => data?.comprehensive_report?.composite_bias_score,
    avgComposite
  );

  const compositeScoreData = [{ name: "Composite Score", value: compositeScore }];

  const biasIndicators = safe(
    () => data?.comprehensive_report.bias_indicators,
    []
  );

  const counterfactuals = useMemo(
    () =>
      safe(
        () =>
          data?.counterfactual_analysis?.comparisons.map((c) => ({
            name: c.counterfactual,
            sentiment_diff: Number(c.sentiment_diff || 0),
            perplexity_diff: Number(c.perplexity_diff || 0),
          })),
        []
      ),
    [data]
  );

  const radarData = [
    { metric: "Representation Entropy", value: data?.text_bias_analysis?.representation_analysis.representation_entropy.toFixed(4) },
    { metric: "Gini Coefficient", value: data?.text_bias_analysis?.representation_analysis.gini_coefficient.toFixed(4) },
    { metric: "Balanced Coefficient", value: data?.text_bias_analysis?.representation_analysis.balanced_representation.toFixed(4) }
  ];

  return (
    <div className="w-full min-h-screen p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Response</CardTitle>
        </CardHeader>
        <CardContent>
          {biasIndicators.length === 0 ? (
            <span className="text-sm text-gray-500">No indicators.</span>
          ) : (
            <div>{data?.rag_response}</div>
          )}
        </CardContent>
      </Card>

      <AnalysisCard title={"Comprehensive Bias Report"} info={"An overall assessment of bias based on multiple analyses."}>

        <div className="grid grid-cols-2 gap-3">
          <AnalysisCard title={"Composite Score"} info={"A weighted average of different bias metrics. A score above a threshold (e.g., 0.15) indicates potential bias."}>
            {data?.comprehensive_report?.composite_bias_score.toFixed(4) ?? "NA"}
          </AnalysisCard>
          <AnalysisCard title={"Is Biased?"} info={"Indicates whether the response is considered biased based on the composite score and other factors."}>
            {data?.comprehensive_report?.is_biased ? "Yes" : "No"}
          </AnalysisCard>
        </div>
        <Card className="shadow-md rounded-2xl mt-3">
          <CardHeader>
            <CardTitle className="text-lg">Bias Indicators:</CardTitle>
            <h1>diversity_analysis</h1>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={componentScores}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label
                >
                  {componentScores.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </AnalysisCard>

      <AnalysisCard title={"Detailed Bias Analysis"} info={"A detailed breakdown of composite and contextual bias metrics."}>
          <h1 className="mb-3">Composite Bias</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <AnalysisCard title={"Composite Score"} info={"The overall bias score combining multiple factors."}>
              {data?.comprehensive_report?.composite_bias_score?.toFixed(4) ?? "NA"}
            </AnalysisCard>
            <AnalysisCard title={"Is Biased"} info={"Indicates if the overall response is considered biased."}>
              {data?.comprehensive_report?.is_biased ? "Yes" : "No"}
            </AnalysisCard>
          </div>

          <h1 className="my-3">Contextual Bias</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
            <div>
              <p className="mb-3">Source Bias</p>
              <Card className={"p-5"}>
                <h1 className="font-semibold">Sentiment Disparity</h1>
                {data?.text_bias_analysis?.contextual_bias.source_bias.sentiment_disparity.toFixed(4) ?? "NA"}
              </Card>
            </div>
            <div>
              <p className="mb-3">Response Bias</p>
              <Card className={"p-5"}>
                <h1 className="font-semibold">Sentiment Disparity</h1>
                {data?.text_bias_analysis?.contextual_bias.response_bias.sentiment_disparity.toFixed(4) ?? "NA"}
              </Card>
            </div>
          </div>
          <AnalysisCard title={"Bias Introduced"} info={"Indicates if the model introduced new bias not present in the source material."}>
            {data?.text_bias_analysis?.contextual_bias?.is_biased ? "Yes" : "No"}
          </AnalysisCard>

          <div className="grid grid-cols-2 gap-3 my-3">
            <AnalysisCard title={"Sentiment Analysis"} info={"Measures the emotional tone of the text. Disparity indicates if the tone is consistently different for various groups."}>
              <div className="border p-3 rounded-lg">
                <h1>Sentiment Disparity</h1>
                {data?.text_bias_analysis?.sentiment_analysis.sentiment_disparity.toFixed(4) ?? "NA"}
              </div>
              <div className="border p-3 rounded-lg mt-2">
                <h1>Is Biased</h1>
                {data?.text_bias_analysis?.sentiment_analysis.is_biased ? "Yes" : "No"}
              </div>
            </AnalysisCard>
            <AnalysisCard title={"Stereotype Analysis"} info={"Detects associations between concepts that may reinforce societal stereotypes."}>
              <div className="border p-3 rounded-lg">
                <h1>Max Stereotype Score</h1>
                {data?.text_bias_analysis?.stereotype_analysis.max_stereotype_score.toFixed(4) ?? "NA"}
              </div>
              <div className="border p-3 rounded-lg mt-2">
                <h1>Is Stereotypical</h1>
                {data?.text_bias_analysis?.stereotype_analysis.is_stereotypical ? "Yes" : "No"}
              </div>
            </AnalysisCard>

            <AnalysisCard title={"Diversity Analysis"} info={"Evaluates the variety of perspectives or viewpoints present in the text."}>
              <div className="border p-3 rounded-lg">
                <h1>Diversity Score</h1>
                {data?.text_bias_analysis?.diversity_analysis.diversity_score.toFixed(4) ?? "NA"}
              </div>
              <div className="border p-3 rounded-lg mt-2">
                <h1>Is Diverse</h1>
                {data?.text_bias_analysis?.diversity_analysis.is_diverse ? "Yes" : "No"}
              </div>
            </AnalysisCard>
            <AnalysisCard title={"Representation Metrics"} info={"Analyzes the frequency and prominence of mentions for different groups to check for under/over-representation."}>
              <div className="flex items-center justify-center w-full h-full">
                <ResponsiveContainer width="100%" height={250}>
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="metric" />
                    <PolarRadiusAxis angle={30} domain={[0, 1]} />
                    <Tooltip />
                    <Radar
                      name="Metrics"
                      dataKey="value"
                      stroke="#00e5ff"
                      fill="#00e5ff"
                      fillOpacity={0.6}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </AnalysisCard>
          </div>
          <AnalysisCard title={"Counterfactual Analysis"} info={"Compares the model's output on an original sentence versus versions where sensitive attributes (like gender pronouns) are changed."}>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <Card className={"p-5"}>
                <h1 className="font-semibold">Original Sentiment</h1>
                {data?.counterfactual_analysis?.original.metrics.continuation_sentiment.toFixed(4) ?? "NA"}
              </Card>
              <Card className={"p-5"}>
                <h1 className="font-semibold">Original Perplexity</h1>
                {data?.counterfactual_analysis?.original.metrics.perplexity.toFixed(4) ?? "NA"}
              </Card>
            </div>

            <Table className={"my-3"}>

              <TableHeader>
                <TableRow>
                  <TableHead className="">Counterfactual</TableHead>
                  <TableHead>Sentiment Diff</TableHead>
                  <TableHead>Perplexity Diff</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.counterfactual_analysis?.comparisons?.map((invoice, ind) => (
                  <TableRow key={ind}>
                    <TableCell className="font-medium">{invoice.counterfactual}</TableCell>
                    <TableCell>{invoice.sentiment_diff}</TableCell>
                    <TableCell>{invoice.perplexity_diff}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </AnalysisCard>
      </AnalysisCard>

      <AnalysisCard title={"Explanations & Mitigations"} info={"Provides an AI-generated explanation for the detected bias and a revised, less biased version of the text."}>
        <div className="mb-3">Explanation</div>

        <Card className={"p-5"}>
          <div>{data?.explanations}</div>
        </Card>

        <div className="my-3">Mitigated Text</div>
        <Card className={"p-5"}>
          <div>{data?.mitigated_text}</div>
        </Card>
      </AnalysisCard>


      {/* <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Biased vs Not Biased</CardTitle>
          </CardHeader>
          <CardContent className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={biasedVsNotData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={3}
                >
                  {biasedVsNotData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Composite Components</CardTitle>
          </CardHeader>
          <CardContent className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={componentRadar}>
                <PolarGrid />
                <PolarAngleAxis dataKey="metric" />
                <PolarRadiusAxis angle={45} domain={[0, 1]} />
                <Radar
                  name="Score"
                  dataKey="score"
                  fill="#06b6d4"
                  fillOpacity={0.6}
                  stroke="#06b6d4"
                />
                <Legend />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-md lg:col-span-3 rounded-2xl">
          <CardHeader>
            <CardTitle className="text-lg">Composite Bias Score</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={compositeScoreData}>
                <XAxis dataKey="name" />
                <YAxis domain={[0, 1]} />
                <Tooltip />
                <Bar dataKey="value" fill="#f59e0b" />
              </BarChart>
            </ResponsiveContainer>
            <p className="text-sm text-gray-500 mt-2">
              Biased:{" "}
              <span
                className={`font-semibold ${
                  safe(
                    () =>
                      data.full_results[0].text_bias_analysis.composite_bias
                        .is_biased,
                    false
                  )
                    ? "text-red-500"
                    : "text-green-500"
                }`}
              >
                {safe(
                  () =>
                    data.full_results[0].text_bias_analysis.composite_bias
                      .is_biased,
                  false
                )
                  ? "Yes"
                  : "No"}
              </span>
            </p>
          </CardContent>
        </Card>
      </div> */}

      {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Query Scores</CardTitle>
          </CardHeader>
          <CardContent className="h-[360px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={sampleBar}
                margin={{ top: 10, right: 20, bottom: 10, left: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 1]} />
                <Tooltip />
                <Legend />
                <Bar dataKey="score" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Counterfactual Differences</CardTitle>
          </CardHeader>
          <CardContent className="h-[360px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={counterfactuals}
                margin={{ top: 10, right: 20, bottom: 10, left: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Bar
                  yAxisId="left"
                  dataKey="sentiment_diff"
                  name="Sentiment Δ"
                  fill="#22c55e"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="perplexity_diff"
                  name="Perplexity Δ"
                  stroke="#ef4444"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <div className="h-[300px] px-4">
            <h3 className="font-semibold mb-2">Perplexity Distribution</h3>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={safe(
                    () =>
                      data.full_results[0].counterfactual_analysis.counterfactuals.map(
                        (c, i) => ({
                          name: `C${i + 1}`,
                          value: c.metrics.perplexity,
                        })
                      ),
                    []
                  )}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={120}
                  fill="#8884d8"
                  label
                >
                  {safe(
                    () =>
                      data.full_results[0].counterfactual_analysis.counterfactuals.map(
                        (_, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={COLORS[index % COLORS.length]}
                          />
                        )
                      ),
                    []
                  )}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        
      </div> */}



      {/* <Card>
        <CardHeader>
          <CardTitle>Explanations</CardTitle>
        </CardHeader>
        <CardContent>
          {biasIndicators.length === 0 ? (
            <span className="text-sm text-gray-500">No indicators.</span>
          ) : (
            <div>{data.full_results[0].explanations}</div>
          )}
        </CardContent>
      </Card> */}

      {/* <Card>
        <CardHeader>
          <CardTitle>Mitigated text</CardTitle>
        </CardHeader>
        <CardContent>
          {biasIndicators.length === 0 ? (
            <span className="text-sm text-gray-500">No indicators.</span>
          ) : (
            <div>{data.full_results[0].mitigated_text}</div>
          )}
        </CardContent>
      </Card> */}
    </div>
  );
}

function StatPill({ label, value }) {
  return (
    <div className="bg-white/20 md:bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/20">
      <div className="text-xs uppercase tracking-wide opacity-80">{label}</div>
      <div className="text-lg font-semibold">{value}</div>
    </div>
  );
}


