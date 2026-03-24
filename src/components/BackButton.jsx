import { useNavigate } from "react-router-dom";
import Button from "./Button";

function BackButton() {
  const navigate = useNavigate();

  function handleNavigateBack(e) {
    e.preventDefault();
    navigate(-1);
  }
  return (
    <div>
      <Button
        type="back"
        onClick={handleNavigateBack}
        // onClick={(e) => {
        //   e.preventDefault();
        //   navigate(-1);
        // }}
      >
        &larr; Back
      </Button>
    </div>
  );
}

export default BackButton;
