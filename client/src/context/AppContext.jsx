import { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";

const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
    const [companyToken, setCompanyToken] = useState(localStorage.getItem('companyToken'));
    const [company, setCompany] = useState(null);

    const backendUrl = import.meta.env.VITE_API_URL;

    // Function to load company data if token exists
    const loadCompanyData = async () => {
        if (companyToken) {
            try {
                const { data } = await axios.get(`${backendUrl}/company/me`, {
                    headers: { Authorization: `Bearer ${companyToken}` }
                });
                if (data.success) {
                    setCompany(data.company);
                } else {
                    setCompany(null);
                    setCompanyToken(null);
                    localStorage.removeItem('companyToken');
                }
            } catch (error) {
                console.error("Failed to load company data", error);
                setCompany(null);
                setCompanyToken(null);
                localStorage.removeItem('companyToken');
            }
        }
    };

    useEffect(() => {
        if (companyToken) {
            loadCompanyData();
        }
    }, [companyToken]);

    const value = {
        backendUrl,
        companyToken,
        setCompanyToken,
        company,
        setCompany
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => {
    return useContext(AppContext);
};
