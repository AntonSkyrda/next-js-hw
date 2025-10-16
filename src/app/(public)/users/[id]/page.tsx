import {FC} from "react";

type CommentProps = {
    params: {
        id: string
    }
}

const UserPage: FC<CommentProps> = async ({params}) => {
    const result = await params

    return (
        <div>
            UserPage {result.id}
        </div>
    )
}

export default UserPage;