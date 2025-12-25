// src/components/Home/style.ts
import styled from "styled-components";

export const HomeContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 70vh;
  padding: 40px 20px;

  img {
    max-width: 700px;
    width: 100%;
    height: auto;
    border-radius: 12px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    margin-bottom: 30px;
  }

  .buttons {
    display: flex;
    gap: 20px;

    button {
      min-width: 120px;
      height: 45px;
      font-size: 16px;
      font-weight: 500;
    }
  }
`;