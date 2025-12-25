import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button} from "antd";
import { DislikeFilled, LikeFilled } from "@ant-design/icons";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer";
import Loader from "../../widgets/Loader";
import { HomeContainer } from "./style";
import { API } from "../../service/api";
import { usePhotos } from "../../context/PhotoContext";
import type { Photo } from "../../interface/interface";

const Home = () => {
  const { addPhoto } = usePhotos();
  const [photoKey, setPhotoKey] = useState<number>(0);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["currentPhoto", photoKey],
    queryFn: API.getPhoto,
  });

  const handleLike = () => {
    if (!data) return;

    const photo: Photo = {
      id: crypto.randomUUID(),
      url: data,
      status: 'liked',
      timestamp: Date.now(),
    };

    addPhoto(photo);
    setPhotoKey(prev => prev + 1);
  };

  const handleDislike = () => {
    if (!data) return;

    const photo: Photo = {
      id: crypto.randomUUID(),
      url: data,
      status: 'disliked',
      timestamp: Date.now(),
    };

    addPhoto(photo);
    setPhotoKey(prev => prev + 1);
  };

  if (isLoading) return <Loader />;
  if (isError) return <div>Error loading photo</div>;
  if (!data) return <div>No photo available</div>;

  return (
    <div>
      <Navbar />
      <HomeContainer>
        <img src={data} alt="Random photo" />
        <div className="buttons">
          <Button 
            type="primary" 
            icon={<LikeFilled />} 
            onClick={handleLike}
            size="large"
          >
            Like
          </Button>
          <Button 
            danger 
            icon={<DislikeFilled />} 
            onClick={handleDislike}
            size="large"
          >
            Dislike
          </Button>
        </div>
      </HomeContainer>
      <Footer />
    </div>
  );
};

export default Home;