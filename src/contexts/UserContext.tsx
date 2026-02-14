import React, { createContext, useContext, useState, useEffect } from "react";

interface UserProfile {
    email: string;
    username: string;
    location: string;
    landArea: string;
}

interface UserContextType {
    user: UserProfile | null;
    updateUser: (profile: UserProfile) => void;
    isLoading: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<UserProfile | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const savedUser = localStorage.getItem("cropscout_user");
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
        setIsLoading(false);
    }, []);

    const updateUser = (profile: UserProfile) => {
        setUser(profile);
        localStorage.setItem("cropscout_user", JSON.stringify(profile));
    };

    return (
        <UserContext.Provider value={{ user, updateUser, isLoading }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error("useUser must be used within a UserProvider");
    }
    return context;
};
