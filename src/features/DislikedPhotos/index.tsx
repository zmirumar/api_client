import { Empty } from "antd";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer";
import { usePhotos } from "../../context/PhotoContext";
import { ArchiveContainer, PhotoGrid, PhotoCard } from "./style";

const DislikedPhotos = () => {
  const { getDislikedPhotos } = usePhotos();
  const dislikedPhotos = getDislikedPhotos();

  return (
    <div>
      <Navbar />
      <ArchiveContainer>
        <h2>Disliked Photos ({dislikedPhotos.length})</h2>
        {dislikedPhotos.length === 0 ? (
          <Empty description="No disliked photos yet" />
        ) : (
          <PhotoGrid>
            {dislikedPhotos.map((photo) => (
              <PhotoCard key={photo.id} status="disliked">
                <img src={photo.url} alt={`Disliked photo ${photo.id}`} />
              </PhotoCard>
            ))}
          </PhotoGrid>
        )}
      </ArchiveContainer>
      <Footer />
    </div>
  );
};

export default DislikedPhotos;
