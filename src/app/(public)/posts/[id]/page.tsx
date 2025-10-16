import {FC} from "react";

type CommentProps = {
    params: {
        id: string
    }
}

const PostPage: FC<CommentProps> = async ({params}) => {
    const result = await params

    return (
        <div>
            PostPage {result.id}
        </div>
    )
}

export default PostPage;