// src/features/Archive/style.ts
// src/features/LikedPhotos/style.ts
// src/features/DislikedPhotos/style.ts
import styled from "styled-components";

export const ArchiveContainer = styled.div`
  max-width: 1200px;
  margin: 40px auto;
  padding: 20px;

  h2 {
    font-size: 28px;
    margin-bottom: 30px;
    text-align: center;
    color: #333;
  }
`;

export const PhotoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  padding: 20px 0;
`;

interface PhotoCardProps {
  status: 'liked' | 'disliked' | 'viewed';
}

export const PhotoCard = styled.div<PhotoCardProps>`
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border: 3px solid ${props => 
    props.status === 'liked' ? '#52c41a' : 
    props.status === 'disliked' ? '#ff4d4f' : '#d9d9d9'
  };

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
  }

  img {
    width: 100%;
    height: 250px;
    object-fit: cover;
    display: block;
  }

  .overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.7), transparent);
    padding: 10px;
    
    .status {
      color: white;
      font-weight: bold;
      text-transform: uppercase;
      font-size: 12px;
    }
  }
`;