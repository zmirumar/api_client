import { useQuery } from "@tanstack/react-query";
import { Button} from "antd";
import { DislikeFilled, LikeFilled } from "@ant-design/icons";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer";
import Loader from "../../widgets/Loader";
import { HomeContainer } from "./style";
import { API } from "../../service/api";

const Home = () => {

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["currentPhoto"],
    queryFn: API.getPhoto,
  });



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
            size="large"
            onClick={() => refetch()}
          >
            Like
          </Button>
          <Button 
            danger 
            icon={<DislikeFilled />} 
            size="large"
              onClick={() => refetch()}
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