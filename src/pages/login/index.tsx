import { SubmitEvent, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Input } from "../../components/input"

import { auth } from "../../services/firebaseConnection"
import { signInWithEmailAndPassword } from "firebase/auth"

export function Login() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    function handleSubmit(e:SubmitEvent){
        e.preventDefault();

        if(email === '' || password === ''){
            alert("Preencha todos os campos");
            return;
        }

        signInWithEmailAndPassword(auth, email, password)
        .then(() => {
            navigate("/admin", {replace: true})
            console.log('logado com sucesso!')
        })
        .catch((error) => {
            console.log(error);
        })
    }

    return(
        <div className="flex w-full h-screen items-center justify-center flex-col">
            <Link className="transition-transform hover:scale-105" to="/">
                <h1 className="mt-11 text-white mb-7 font-bold text-5xl">Dev
                    <span className="bg-linear-to-r from-blue-400 to-blue-800 bg-clip-text text-transparent">Diniz</span></h1>
            </Link>

            <form onSubmit={handleSubmit}  className="w-full max-w-xl flex flex-col px-2">
                <Input
                placeholder="Digite o seu email"
                type="email"
                value={email}
                onChange={ (e) => setEmail(e.target.value)}
                />
                <Input
                placeholder="******"
                type="password"
                value={password}
                onChange={ (e) => setPassword(e.target.value)}
                />

                <button
                type="submit"
                className="h-9 bg-blue-600 rounded border-0 text-lg font-medium text-white cursor-pointer transition-colors hover:bg-blue-500">
                    Acessar
                </button>
            </form>
        </div>
    )
}