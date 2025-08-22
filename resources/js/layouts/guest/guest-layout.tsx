import { AppShell } from '@/components/app-shell';
import TheNavbar from '@/components/nav-bar';
import React from 'react';

const TheGuestLayoutTemplate = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            <AppShell>
                <header>
                    <TheNavbar />
                </header>

                <main>{children}</main>
            </AppShell>
        </>
    );
};

export default TheGuestLayoutTemplate;
