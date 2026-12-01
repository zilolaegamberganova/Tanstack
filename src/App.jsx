import { useState } from "react";
import "./App.css";
import PostList from "./components/PostList";
import PostDetail from "./components/PostDetail";
import RegisterForm from "./components/RegisterForm";

function App() {
  const [selectedId, setSelectedId] = useState(null);

  return (
    <>
      <h1>TanStack Query</h1>

      <h2>1. Postlar (useQuery)</h2>
      <PostList onSelect={setSelectedId} />

      <h2>2. Tanlangan post (by id )</h2>
      <PostDetail id={selectedId} />

      <h2>3. Ro'yxatdan o'tish (useMutation)</h2>
      <RegisterForm />
    </>
  );
}

export default App;