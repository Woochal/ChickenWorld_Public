import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`


/* box-sizing 규칙을 명시합니다. */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  color: black;
  /* width: 100dvw; */
  width: 100%;
  overflow-x: hidden;
  height: 100%;
  background: #fff;
  border-color: #3b3b3b;
  user-select: none;
  font-family: "CookieRun-Regular";
  box-sizing: border-box;
  overscroll-behavior-y: none;
}


div {
  display:flex;
  box-sizing: border-box;
}

canvas {
  touch-action: none;
}


button{
  border-style: none;

}

input{
  border-style: solid;
  border-color: #171717;
}


.btn {
  padding: 0.5rem 1.25rem;
  border-radius: 1.5rem;
  color: white;
  background-color: ${(props) => props.theme.colors.blue};
  margin: 1.25rem 0;
  border: 1px solid transparent;
  transition: all 0.3s ease;
}

`;

export default GlobalStyles;
