import "../index.css";
import logo from "../imgs/logoAlternativa.jpg"

function Home() {
    return (
        <div className="text-3xl w-screen h-screen flex flex-col justify-center content-center items-center bg-blue-700 font-sans">
            <img src={logo} alt="logo da empresa" className="rounded-full" />
            <h1 className="flex flex-col items-center m-3">Bem vindo <span className="text-center font-medium"> clique e inicie sua compra de passagens !</span></h1>

            <button id="btnStart" type="button" className="bg-amber-100 p-4 rounded-4xl font-bold w-80">Iniciar Compra</button>
        </div>
    )
}

export default Home;