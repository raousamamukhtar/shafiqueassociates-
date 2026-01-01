import { Projects } from '@/components/views/project'
import React from 'react'

// Force dynamic rendering to avoid build-time Sanity calls
export const dynamic = 'force-dynamic';

export default function page() {
    return (
        <>
            <Projects />
        </>
    )
}
