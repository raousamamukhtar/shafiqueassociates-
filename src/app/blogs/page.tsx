import React from "react";
import Blogs from "@/components/views/blogs";

// Force dynamic rendering to avoid build-time Sanity calls
export const dynamic = 'force-dynamic';

export default function page() {
    return <Blogs />;
}
