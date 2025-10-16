import {FC} from "react";

type CommentProps = {
    params: {
        id: string
    }
}

const CommentPage: FC<CommentProps> = async ({params}) => {
    const result = await params

    return (
        <div>
            CommentPage {result.id}
        </div>
    )
}

export default CommentPage;