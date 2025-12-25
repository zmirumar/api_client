import { BrowserRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { PhotoProvider } from "./context/PhotoContext";
import Home from "./components/Home/Home";
import LikedPhotos from "./features/LikedPhotos";
import DislikedPhotos from "./features/DislikedPhotos";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <PhotoProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/liked" element={<LikedPhotos />} />
            <Route path="/disliked" element={<DislikedPhotos />} />
          </Routes>
        </BrowserRouter>
      </PhotoProvider>
    </QueryClientProvider>
  );
};

export default App;