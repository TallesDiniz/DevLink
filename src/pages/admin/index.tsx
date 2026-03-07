import { Header } from "../../components/header"
import { Input } from "../../components/input"
import { useState, SubmitEvent, useEffect} from "react"
import { FiTrash, FiLink } from "react-icons/fi"
import { db } from "../../services/firebaseConnection"
import { addDoc, collection, onSnapshot, query, orderBy, doc, deleteDoc } from "firebase/firestore"

interface LinkProps {
    id: string;
    name: string;
    url: string;
    bg: string;
    color: string;

}

export function Admin() {
    const [nameInput, setNameInput] = useState('')
    const [urlInput, setUrlInput] = useState('')
    const [textColorInput, setTextColorInput] = useState('#f1f1f1')
    const [backgroundColorInput, setBackgroundColorInput] = useState('#121212')
    const [links, setLinks] = useState<LinkProps[]>([])

    useEffect(() => {
        const linksRef = collection(db, "links");
        const queryRef = query(linksRef, orderBy("created", "asc"))

        const unSub = onSnapshot(queryRef, (snapshot) => {
            let list = [] as LinkProps[];
            snapshot.forEach((doc) => {
                list.push({
                    id: doc.id,
                    name: doc.data().name,
                    url: doc.data().url,
                    bg: doc.data().bg,
                    color: doc.data().color
                })
            })
           setLinks(list);
        })

        return() => {
            unSub()
        }
    }, [])

    async function handleDeleteLink(id: string) {
        const docRef = doc(db, "links", id)
        await deleteDoc(docRef)
    }

     function handleRegister(e: SubmitEvent) {
        e.preventDefault()

        if(nameInput === '' || urlInput === ''){
            alert("Preencha todos os campos!!")
            return;
        }

        addDoc(collection(db, "links"), {
            name: nameInput,
            url: urlInput,
            bg: backgroundColorInput,
            color: textColorInput,
            created: new Date()
        })
        .then(() => {
            setNameInput("")
            setUrlInput("")
            console.log("CADASTRADO COM SUCESSO!")
        })
        .catch((error) => {
            console.log(error)
        })
    }

    return(
        <div className="flex items-center flex-col min-h-screen pb-7 px-2">
            <Header/>

            <form className="flex flex-col mt-8 mb-3 w-full max-w-xl" onSubmit={handleRegister}>
                <label className="text-white font-medium mt-2 mb-2 ">Nome do link</label>
                <Input
                    placeholder="Digite o nome do link..."
                    value={nameInput}
                    onChange={ (e) => setNameInput(e.target.value) }
                    
                />
                <label className="text-white font-medium mt-2 mb-2 ">URL do link</label>
                <Input
                    type='url'
                    placeholder="Digite a url..."
                    value={urlInput}
                    onChange={ (e) => setUrlInput(e.target.value) }
                    
                />

                <section className="flex my-4 gap-5">
                    <div className="flex gap-2">
                        <label className="text-white font-medium mt-2 mb-2">Cor do Link</label>
                        <input 
                        type="color" 
                        value={textColorInput}
                        onChange={(e) => setTextColorInput(e.target.value)}
                        />
                    </div>

                     <div className="flex gap-2">
                        <label className="text-white font-medium mt-2 mb-2">Fundo do Link</label>
                        <input 
                        type="color" 
                        value={backgroundColorInput}
                        onChange={(e) => setBackgroundColorInput(e.target.value)}
                        />
                    </div>
                </section>

             {nameInput !== '' && (
                   <div className="flex justify-center items-center flex-col mb-7 p-1 border-gray-100/25 border rounded-md">
                    <label className="text-white font-medium mt-2 mb-3">Prévia:</label>
                    <article 
                    className="w-11/12 max-w-lg flex flex-col items-center justify-between bg-zinc-900 rounded px-1 py-3"
                    style={{marginBottom: 8, marginTop: 8, backgroundColor: backgroundColorInput, color: textColorInput }}
                    >
                    
                        <p className="font-medium">
                            {nameInput}
                        </p>
                    </article>
                </div>
             )}

                <button type="submit" className="bg-blue-600 h-9 rounded-md text-white font-medium gap-4 cursor-pointer flex justify-center items-center hover:bg-blue-500 transition-colors">
                    Cadastrar
                </button>

            </form>

            <h2 className="font-bold text-white mb-4 text-2xl mt-4">
                Meus Links
            </h2>

             {links.map((link) => (
                <article
                key={link.id} 
                className="flex  items-center justify-between w-11/12 max-w-xl rounded py-3 px-2 mb-2 select-none"
                style={{backgroundColor: link.bg, color: link.color}}
                >
                    <p>{link.name}</p>
                    <div>
                        <button
                        className="py-1 px-2 cursor-pointer transition-transform hover:scale-95"
                        onClick={() => handleDeleteLink(link.id) }
                        >
                        <FiTrash size={18} color={link.color}/>
                        </button>
                    </div>
                </article>
             ) )}
           
        </div>
    )
}