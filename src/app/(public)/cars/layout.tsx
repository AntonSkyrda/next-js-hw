import {Metadata} from "next";
import React from "react";
import {MenuComponent} from "@/components/menu-component/MenuComponent";

export const metadata: Metadata = {
    title: "Cars"
}

type Props = {
    children: React.ReactNode
}

const CarsLayout = ({children}: Props) => {
    return (
        <div>
            <MenuComponent/>
            {
                children
            }
        </div>
    )
}

export default CarsLayout;