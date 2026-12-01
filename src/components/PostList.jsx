import { useGetAllData } from "../hooks/useGetAllData";

export default function PostList({onSelect}){
    const {data, isPending,isError}=useGetAllData();

    if (isPending) return <p>Yuklanmoqda ...</p>;
    if (isError) return <p>Xatolik yuz berdi </p>;

    return (
        <ul>
            {data.map((post)=>(
                <li key={post.id}>
                    <button onClick={()=>onSelect(post.id)}>{post.title}</button>
                </li>
            ))}
        </ul>
    );
}