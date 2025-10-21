"use client";
import { useState, useEffect } from "react";
import Loader from "../components/loader";
import Letter from "../components/letter";

export default function LetterPage() {
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowLoader(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  return <>{showLoader ? <Loader /> : <Letter />}</>;
}
