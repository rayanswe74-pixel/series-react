
function Header({platform,count})
{
return(
<header className="header">
  <h1 className="header__logo">{platform}</h1>
  <p className="header__count">  סדרות בקטלוג{count}</p>
</header>
);
}
export default Header;