import { useGetDataById } from "../hooks/useGetDataById";

export default function PostDetail({id}){
    const {data,isPending,isError}=useGetDataById(id);

    if (!id) return <p>Postni tanlang</p>;
    if (isPending) return <p>Loading...</p>;
    if (isError) return <p>Post topilmadi</p>;

    return(
        <div>
            <h2>{data.title}</h2>
            <p>{data.body}</p>
        </div>
    );
}