import React, { useState, useEffect } from "react";
import { Model } from "survey-core";
import { Survey } from "survey-react-ui";
// use the shipped SurveyJS core stylesheet (modern.css isn't present in v2+ packages)
import "survey-core/survey-core.min.css";
import { themeJson } from "./theme";
import "./index.css";
import { json } from "./json";

function App() {
    // Apply the theme JSON by writing CSS variables to :root so SurveyJS styles pick them up
    useEffect(() => {
        if (themeJson && themeJson.cssVariables) {
            const root = document.documentElement;
            Object.entries(themeJson.cssVariables).forEach(([key, value]) => {
                try {
                    root.style.setProperty(key, value);
                }
                catch (e) {
                    // ignore invalid properties
                }
            });
        }
    }, []);
    const survey = new Model(json);
    const [result, setResult] = useState(null);
    survey.onComplete.add((sender, options) => {
        setResult(sender.data);
        console.log(JSON.stringify(sender.data, null, 3));
    });
    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '20px' }}>
            <h1 style={{ marginBottom: 16 }}>Survey Demo</h1>
            <Survey model={survey} />
            {result && (
                <div style={{ marginTop: 24, padding: 12, background: '#fff', borderRadius: 8 }}>
                    <h3>Submitted data</h3>
                    <pre style={{ whiteSpace: 'pre-wrap' }}>{JSON.stringify(result, null, 2)}</pre>
                </div>
            )}
        </div>
    );
}

export default App;