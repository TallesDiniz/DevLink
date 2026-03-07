import { Input } from "../../components/input"
import { Header } from "../../components/header"
import { useState, SubmitEvent, useEffect } from "react"

import { db } from "../../services/firebaseConnection"
import { setDoc, doc, getDoc } from "firebase/firestore"

export function Networks() {
    const [github, setGithub] = useState('')
    const [instagram, setInstagram] = useState('')
    const [linkedin, setLinkedin] = useState('')

    useEffect(() => {
        function loadLinks(){
            const docRef = doc(db, "social", "link")
            getDoc(docRef)
            .then((snapshot) => {
                if(snapshot.data() !== undefined){
                    setGithub(snapshot.data()?.facebook)
                    setInstagram(snapshot.data()?.instagram)
                    setLinkedin(snapshot.data()?.youtube)
                } 
            })
        }

        loadLinks();
    }, [])

    function confirmedMessage() {
        alert("Links salvos com sucessos")
    }

    function handleRegister(e: SubmitEvent) {
        e.preventDefault();
        setDoc(doc(db, "social", "link"), {
            github: github,
            instagram: instagram,
            linkedin: linkedin
        })
        .then(() => {
            console.log("CADASTRADO COM SUCESSO")
        })
        .catch((error) => {
            console.log(error)
        })
    }

    return(
        <div className="flex items-center flex-col min-h-screen pb-7 px-2">
            <Header/>


            <h1 className="text-white text-3xl font-medium mt-8 mb-4">Minhas redes sociais</h1>

            <form onSubmit={handleRegister} className="flex flex-col max-w-xl w-full">
                <label className="text-white font-medium mt-2 mb-2">Link do Github</label>
                <Input
                type='url'
                placeholder="Digite a url do Facebook"
                value={github}
                onChange={(e) => setGithub(e.target.value)}
                />

                <label className="text-white font-medium mt-2 mb-2">Link do Instagram</label>
                <Input
                type='url'
                placeholder="Digite a url do Instagram"
                value={instagram}
                onChange={(e) => setInstagram(e.target.value)}
                />

                <label className="text-white font-medium mt-2 mb-2">Link do Linkedin</label>
                <Input
                type='url'
                placeholder="Digite a url do Youtube"
                value={linkedin}
                onChange={(e) => setLinkedin(e.target.value)}
                />

                <button 
                type="submit"
                className="text-white bg-blue-600 h-9 rounded-md items-center justify-center flex mb-7 font-medium mt-5 transition-colors hover:bg-blue-500 cursor-pointer"
                onClick={confirmedMessage}
                >
                    Salvar Links
                </button>
            </form>
        </div>
    )
}