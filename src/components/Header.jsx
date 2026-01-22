import WeatherDropdown from "./WeatherDropdown";

function Header() {
  return (
    <header>
      <nav>
        <a href="/">Home</a>
        <a href="#about">About Me</a>
        <a href="#contact">Contact</a>

        <WeatherDropdown />
      </nav>
    </header>
  );
}

export default Header;
