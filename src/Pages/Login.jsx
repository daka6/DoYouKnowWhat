import astro from "../assets/images/pixel-astro.png";
import alien from "../assets/images/pixel-alien.png";
import "./Login.css";

export default function Login() {
  return (
    <>
      <section className="main-login">
        <div className="image-container">
          <img src={astro} alt="astro" className="astro" />
          <img src={alien} alt="alien" className="alien" />
        </div>
        <div className="log-container">
          <h1 className="main-login-title">
            Get your credential to travel with us through space
          </h1>
          <button className="main-login-btn">Login</button>
          <button className="login-create-credential">Create credential</button>
        </div>
      </section>
    </>
  );
}
