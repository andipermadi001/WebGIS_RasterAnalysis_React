"use client";
import { useContext } from "react";
import { AuthContext } from "../api/AuthContext";

export const useAuth = () => useContext(AuthContext);
