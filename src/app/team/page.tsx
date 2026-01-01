import Team from '@/components/views/team'
import React from 'react'

// Force dynamic rendering to avoid build-time Sanity calls
export const dynamic = 'force-dynamic';

export default function page() {
    return (
        <>
            <Team />
        </>
    )
}
