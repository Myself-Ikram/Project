import { useEffect, useState } from "react";
import axiosconfig from "../Services/axiosConfig";

const useCountries = () => {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axiosconfig
      .get("https://restcountries.com/v3.1/all")
      .then((res) => {
        setCountries(res.data.map((c) => ({ label: c.name.common, value: c.cca2 })));
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const fetchStates = (countryCode) => {
    setLoading(true);
  
    if (countryCode === "IN") {
      setTimeout(() => {
        setStates([
          { label: "Andhra Pradesh", value: "AP" },
          { label: "Arunachal Pradesh", value: "AR" },
          { label: "Assam", value: "AS" },
          { label: "Bihar", value: "BR" },
          { label: "Chhattisgarh", value: "CG" },
          { label: "Goa", value: "GA" },
          { label: "Gujarat", value: "GJ" },
          { label: "Haryana", value: "HR" },
          { label: "Himachal Pradesh", value: "HP" },
          { label: "Jharkhand", value: "JH" },
          { label: "Karnataka", value: "KA" },
          { label: "Kerala", value: "KL" },
          { label: "Madhya Pradesh", value: "MP" },
          { label: "Maharashtra", value: "MH" },
          { label: "Manipur", value: "MN" },
          { label: "Meghalaya", value: "ML" },
          { label: "Mizoram", value: "MZ" },
          { label: "Nagaland", value: "NL" },
          { label: "Odisha", value: "OD" },
          { label: "Punjab", value: "PB" },
          { label: "Rajasthan", value: "RJ" },
          { label: "Sikkim", value: "SK" },
          { label: "Tamil Nadu", value: "TN" },
          { label: "Telangana", value: "TG" },
          { label: "Tripura", value: "TR" },
          { label: "Uttar Pradesh", value: "UP" },
          { label: "Uttarakhand", value: "UK" },
          { label: "West Bengal", value: "WB" },
          { label: "Andaman and Nicobar Islands", value: "AN" },
          { label: "Chandigarh", value: "CH" },
          { label: "Dadra and Nagar Haveli and Daman and Diu", value: "DN" },
          { label: "Delhi", value: "DL" },
          { label: "Jammu and Kashmir", value: "JK" },
          { label: "Ladakh", value: "LA" },
          { label: "Lakshadweep", value: "LD" },
          { label: "Puducherry", value: "PY" }
        ]);
        setLoading(false);
      },500);
    } else {
      setStates([]);
      setLoading(false);
    }
  };
  

  return { countries, states, loading, error, fetchStates };
};

export default useCountries;
