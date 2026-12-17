import { getAllInterviewReports, generateInterviewReport, getInterviewReportById, generateResumePdf } from "../services/interview.api";
import { useCallback, useContext, useEffect, useState } from "react";
import { InterviewContext } from "../interviewContext";
import { useParams } from "react-router";

export const useInterview = () => {
    const context = useContext(InterviewContext);
    const { interviewId } = useParams();

    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider");
    }

    const { loading, setLoading, report, setReport, reports, setReports } = context;
    const [reportsLoading, setReportsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [pdfLoading, setPdfLoading] = useState(false);

    const generateReport = useCallback(async ({ jobDescription, selfDescription, resumeFile }) => {
        setLoading(true);
        setError(null);
        try {
            const response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile });
            setReport(response.interviewReport);
            return response.interviewReport;
        } catch (err) {
            const message = err.response?.data?.message || "Failed to generate interview report.";
            setError(message);
            return null;
        } finally {
            setLoading(false);
        }
    }, [setLoading, setReport]);

    const getReportById = useCallback(async (id) => {
        setLoading(true);
        setError(null);
        try {
            const response = await getInterviewReportById(id);
            setReport(response.interviewReport);
            return response.interviewReport;
        } catch (err) {
            const message = err.response?.data?.message || "Failed to fetch interview report.";
            setError(message);
            setReport(null);
            return null;
        } finally {
            setLoading(false);
        }
    }, [setLoading, setReport]);

    const getReports = useCallback(async () => {
        setReportsLoading(true);
        setError(null);
        try {
            const response = await getAllInterviewReports();
            setReports(response.interviewReports || []);
            return response.interviewReports || [];
        } catch (err) {
            const message = err.response?.data?.message || "Failed to fetch interview reports.";
            setError(message);
            return [];
        } finally {
            setReportsLoading(false);
        }
    }, [setReports]);

    const getResumePdf = useCallback(async (interviewReportId) => {
        setPdfLoading(true);
        setError(null);
        try {
            const response = await generateResumePdf({ interviewReportId });
            const url = window.URL.createObjectURL(new Blob([response], { type: "application/pdf" }));
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", `resume_${interviewReportId}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
        } catch (err) {
            let message = "Failed to generate resume PDF.";
            const data = err.response?.data;
            if (data instanceof Blob) {
                try {
                    const parsed = JSON.parse(await data.text());
                    if (parsed?.message) message = parsed.message;
                } catch {
                    // Ignore JSON parse errors on non-JSON blob responses
                }
            } else if (data?.message) {
                message = data.message;
            }
            setError(message);
        } finally {
            setPdfLoading(false);
        }
    }, []);

    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId);
        } else {
            getReports();
        }
    }, [interviewId, getReportById, getReports]);

    return { loading, reportsLoading, pdfLoading, error, setError, report, reports, generateReport, getReportById, getReports, getResumePdf };
};
