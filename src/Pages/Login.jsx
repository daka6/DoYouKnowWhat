import astro from "../assets/images/astro.png";
import alien from "../assets/images/alien-2.png";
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
