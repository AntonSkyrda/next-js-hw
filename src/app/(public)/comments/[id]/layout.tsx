import {Metadata} from "next";
import React from "react";

export const metadata: Metadata = {
    title: "Comment",
}

type Props = {children: React.ReactNode}

const CommentLayout = ({ children }: Props) => {
    return (
        <div>
            {
                children
            }
        </div>
    )
}

export default CommentLayout;