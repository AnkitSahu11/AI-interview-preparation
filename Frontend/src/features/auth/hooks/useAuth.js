import { useContext } from "react";
import { AuthContext } from "../authContext";
import { login, register, logout } from "../services/auth.api";

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }

    const { user, setUser, loading, setLoading } = context;

    const handleLogin = async ({ email, password }) => {
        try {
            const data = await login({ email, password });
            setUser(data.user);
            return data.user;
        } catch (err) {
            const message = err.response?.data?.message || "Failed to login. Please try again.";
            throw new Error(message);
        }
    };

    const handleRegister = async ({ username, email, password }) => {
        try {
            const data = await register({ username, email, password });
            setUser(data.user);
            return data.user;
        } catch (err) {
            const message = err.response?.data?.message || "Failed to register. Please try again.";
            throw new Error(message);
        }
    };

    const handleLogout = async () => {
        setLoading(true);
        try {
            await logout();
            setUser(null);
        } catch (err) {
            const message = err.response?.data?.message || "Failed to logout.";
            throw new Error(message);
        } finally {
            setLoading(false);
        }
    };

    return { user, loading, handleRegister, handleLogin, handleLogout };
};
