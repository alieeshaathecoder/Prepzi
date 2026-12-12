import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="main">
      <header>
        <h1>Prepzi</h1>

        <div className="auth-buttons">
          <span className="login" onClick={() => navigate("/login")}>
            Log in
          </span>
          <span className="signup" onClick={() => navigate("/signup")}>
            Sign up
          </span>
        </div>
      </header>

      <div className="content">
        <p>Question papers on any topic</p>

        <h1>Practice papers on any topic, in seconds.</h1>

        <p>
          Type what you're studying. Pick the level and marks. Start practising.
        </p>

        <div className="input-box">
          <input
            type="text"
            placeholder="e.g. Photosynthesis, Newton's laws, Quadratic equations"
          />
          <button>↑</button>
        </div>

        <div className="instructions">
          <div className="Card">
            <div>1</div>
            <h3>Enter your topics</h3>
            <p>
              Add one topic or many, from a single chapter to a whole syllabus.
            </p>
          </div>
          <div className="Card">
            <div>2</div>
            <h3>Choose your paper</h3>
            <p>Set the level, total marks and number of questions.</p>
          </div>
          <div className="Card">
            <div>3</div>
            <h3>Practise and save</h3>
            <p>
              Keep your papers and favourite topics in your profile to come back
              to.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
