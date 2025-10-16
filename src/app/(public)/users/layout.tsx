import {Metadata} from "next";
import React from "react";
import {allowedDisplayValues} from "next/dist/compiled/@next/font/dist/constants";

export const metadata: Metadata = {
    title: "Users",
}

type Props = {
    children: React.ReactNode;
}

const UsersLayout = ({ children }: Props) => {
    return (
        <div>
            {
                children
            }
        </div>
    )
}

export default UsersLayout;