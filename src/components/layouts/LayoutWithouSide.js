'use client';

import Header from '../../components/layouts/Header';



const LayoutWithouSide = ({ children }) => {

    return (
        <>
            {/* Header */}
            <Header />
            <div className="mt-15 bg-red w-full">
                {children}
            </div>
        </>
    );
};

export default LayoutWithouSide;
