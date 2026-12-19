import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import OptimizedImage from "@/components/OptimizedImage";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-navy px-4">
      <div className="text-center max-w-md">
        <OptimizedImage
          src="/az-logo.png"
          alt="AZ Africa Global Investments"
          className="h-16 w-auto object-contain mx-auto mb-6"
          width={256}
          height={198}
        />
        <h1 className="text-5xl font-bold mb-4 text-white">404</h1>
        <p className="text-xl text-white/75 mb-6">This page could not be found.</p>
        <a href="/" className="inline-flex items-center justify-center rounded-xl bg-accent px-6 py-3 font-semibold text-navy hover:bg-accent/90">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
