import React from "react";
import { Link } from "react-router-dom";
import { useTitle } from "../ui/bits";

export default function NotFound() {
  useTitle("Page not found");
  return (
    <div className="wrap py-24">
      <h1 className="text-4xl">This page doesn't exist</h1>
      <p className="mt-3 text-muted">The link may be old. Start from your exam board instead.</p>
      <Link to="/" className="btn-solid mt-6">Choose your board</Link>
    </div>
  );
}
