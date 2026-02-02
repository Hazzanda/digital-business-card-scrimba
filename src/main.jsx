import { createRoot } from 'react-dom/client';
import './index.css';

createRoot(document.getElementById('root')).render(
  <div className="card">
    <img src="./src/assets/hadiza.JPG" width="100%" alt="Profile" />

    <div className="card-content">
      <h2>Shaibu Hadiza</h2>
      <p className="title">Medical Doctor</p>
      <small>hadizat16@gmail.com</small>

      <div className="buttons">
        <button className="email-btn">
          <span>✉</span> Email
        </button>
        <button className="linkedin-btn">
          <span>in</span> LinkedIn
        </button>
      </div>

      <div className="info-section">
        <h4>About</h4>
        <p>Astalavista About</p>

        <h4>Interests</h4>
        <p>Astalavista Interests</p>
      </div>
    </div>

    <footer>
      <a href="#">
        <img src="" alt="Twitter" />
      </a>
      <a href="#">
        <img src="" alt="Facebook" />
      </a>
      <a href="#">
        <img src="" alt="Instagram" />
      </a>
      <a href="#">
        <img src="" alt="GitHub" />
      </a>
    </footer>
  </div>
);
