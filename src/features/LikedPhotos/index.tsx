// src/features/LikedPhotos/index.tsx
import { Empty } from "antd";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer";
import { usePhotos } from "../../context/PhotoContext";
import { ArchiveContainer, PhotoGrid, PhotoCard } from "./style";

const LikedPhotos = () => {
  const { getLikedPhotos } = usePhotos();
  const likedPhotos = getLikedPhotos();

  return (
    <div>
      <Navbar />
      <ArchiveContainer>
        <h2>Liked Photos ({likedPhotos.length})</h2>
        {likedPhotos.length === 0 ? (
          <Empty description="No liked photos yet" />
        ) : (
          <PhotoGrid>
            {likedPhotos.map((photo) => (
              <PhotoCard key={photo.id} status="liked">
                <img src={photo.url} alt={`Liked photo ${photo.id}`} />
              </PhotoCard>
            ))}
          </PhotoGrid>
        )}
      </ArchiveContainer>
      <Footer />
    </div>
  );
};

export default LikedPhotos;