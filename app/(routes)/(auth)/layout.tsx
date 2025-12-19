import React from "react";

const AuthLayout = ({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) => {
    return (
        <>
            <div className="h-full">
                <div className="h-full relative">
                    <div className="h-full w-full max-w-md mx-auto">
                        <div className="bg-black/70 px-14 py-16">
                            {children}
                        </div>
                    </div>
                </div>
            </div>
        </>
        
    );
};

export default AuthLayout;
