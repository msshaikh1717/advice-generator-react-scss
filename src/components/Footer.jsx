import diceIcon from "../advice-generator-app-main/images/icon-dice.svg";
import patterDividerMob from "../advice-generator-app-main/images/pattern-divider-mobile.svg";

const url = "https://api.adviceslip.com/advice";

function Footer({ setId, setAdvice }) {
  function handleGenerateAdvice() {
    async function getAdvice() {
      const res = await fetch(
        `https://api.adviceslip.com/advice?timestamp=${Date.now()}`
      );
      const data = await res.json();
      setId(data.slip.id);
      setAdvice(data.slip.advice);
    }
    getAdvice(url);
  }

  return (
    <footer className="footer">
      <img className="footer-pattern" src={patterDividerMob} alt=""></img>
      <span className="footer-span" onClick={handleGenerateAdvice}>
        <img className="dice-btn" src={diceIcon} alt=""></img>
      </span>
    </footer>
  );
}

export default Footer;
