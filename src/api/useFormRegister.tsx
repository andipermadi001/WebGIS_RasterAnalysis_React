import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerFormSchema } from "../../Model/Users";
import { useAuthStore } from ".././store/useAuthStore"; // ✅ Integrasi Zustand
import { NODE_API_URL } from "../config/api";

export type RegisterFormSchema = z.infer<typeof registerFormSchema>;
export type LoginFormSchema = {
  username: string;
  password: string;
};

export const useFormRegister = () => {
  const navigate = useNavigate();

  // buar simpen data user ke src/store/useAuth --> Zustand
  const setAuthenticated = useAuthStore((state) => state.setAuthenticated); // ✅ ambil setter dari store
  const setUser = useAuthStore((state) => state.setUser);

  // FORM REGISTER
  const registerForm = useForm<RegisterFormSchema>({
    resolver: zodResolver(registerFormSchema),
    mode: "all",
  });

  // FORM LOGIN
  const loginForm = useForm<LoginFormSchema>();

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);

  // REGISTER
  const handleRegisterUser = async (
    values: RegisterFormSchema,
    onSuccess?: () => void
  ) => {
    try {
      setIsLoading(true);

      const response = await fetch(`${NODE_API_URL}/api/users/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setErrorMessage("");
        registerForm.reset();

        if (result.data?.token) {
          localStorage.setItem("token", result.data.token);
          setAuthenticated(true); // ✅ update Zustand
        }

        toast.success(result.message || "Register berhasil!");
        navigate("/dashboard");
        setUser({
          username: result.data.user.username,
          email: result.data.user.email,
        });
        if (onSuccess) onSuccess(); // ✅ tutup popup
      } else {
        const errMsg =
          result.errors?.[0]?.message || result.message || "Register gagal";
        setErrorMessage(errMsg);
        toast.error(errMsg);
      }
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : "Unknown error";
      setErrorMessage(errMsg);
      toast.error(errMsg);
    } finally {
      setIsLoading(false);
    }
  };

  // LOGIN
  const handleLoginUser = async (
    values: LoginFormSchema,
    onSuccess?: () => void
  ) => {
    try {
      setIsLoading(true);
      toast.dismiss();

      const response = await fetch(`${NODE_API_URL}/api/users/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setErrorMessage("");
        loginForm.reset();

        if (result.token) {
          localStorage.setItem("token", result.token);
          setAuthenticated(true); // ✅ update Zustand
          console.log(result);
          setUser({
            username: result.data.user.username,
            email: result.data.user.email,
          });
        }

        toast.success(result.message || "Login berhasil!");
        navigate("/dashboard");

        if (onSuccess) onSuccess(); // ✅ tutup popup
      } else {
        const errorMsg =
          result.errors?.[0]?.message || result.message || "Login gagal";
        setErrorMessage(errorMsg);
        toast.error(errorMsg);
      }
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : "Unknown error";
      setErrorMessage(errMsg);
      toast.error(errMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    registerForm,
    loginForm,
    handleRegisterUser,
    handleLoginUser,
    showPassword,
    setShowPassword,
    showRepeatPassword,
    setShowRepeatPassword,
    isLoading,
    errorMessage,
  };
};
