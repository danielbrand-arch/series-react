

function Header ({platform, count}){
    return(
<header class="header">
  <h1 class="header__logo">{platform}</h1>
  <p class="header__count">סדרות בקטלוג: {count}</p>
</header>
);
}

export default Header

