import "../styles/globals.css";
import Header from "../components/Header";

export default function App({ Component, pageProps }) {
  return (
    <>
      <Header />
      <div className="header-space">
        <Component {...pageProps} />
      </div>
    </>
  );
}
