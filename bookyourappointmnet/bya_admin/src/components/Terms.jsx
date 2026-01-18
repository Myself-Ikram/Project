import React, { useEffect, useState } from "react";
import ReactQuill from "react-quill";
import { Button, Card, CardBody } from "@windmill/react-ui";
import axios from "axios";
import { config } from "@/App";
import { SERVER } from "@/constant/constant";

const TermsEditor = () => {
    const [terms, setTerms] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState("");


    // Fetch existing terms from backend
    useEffect(() => {
        const fetchTerms = async () => {
            try {
                const res = await axios.get(`${SERVER}/v1/admin/access-control/settings/terms
                    `, config)
                if (res.data?.content) {
                    setTerms(res.data.content)
                }
            } catch (err) {
                console.error(err);
                setError("Failed to load terms.");
            }
        };

        fetchTerms();
    }, []);

    // Submit terms
    const handleUpdate = async () => {
        setLoading(true);
        setError("");
        setSuccess(false);

        try {
            const res = await axios.post(`${SERVER}/v1/admin/access-control/settings/terms`
                , {
                    content: terms
                }, config)
            if (res.status === 200) {
                setSuccess(true);
            }
        } catch (err) {
            console.error(err);
            setError("Failed to update terms.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card className="p-4 mt-6">
            <CardBody>
                <h2 className="text-xl font-semibold mb-4 dark:text-white">Terms & Conditions</h2>
                <ReactQuill
                    value={terms}
                    onChange={setTerms}
                    theme="snow"
                    className=" dark:text-white"
                    style={{ height: 500 }}
                />

                <Button onClick={handleUpdate} disabled={loading} className={" mt-14"}>
                    {loading ? "Updating..." : "Update"}
                </Button>

                {success && <p className="text-green-600 mt-2">Updated successfully!</p>}
                {error && <p className="text-red-600 mt-2">{error}</p>}
            </CardBody>
        </Card>
    );
};

export default TermsEditor;
