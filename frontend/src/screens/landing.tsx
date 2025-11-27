import { useNavigate } from "react-router-dom"

export const Landing = () => {
    const navigate = useNavigate()
    return <div>
        <div className="mt-2">
            <div className="grid grid-cols-1 gap-4 
            md: grid-cols-2">
                <div className="flex jusify-center">
                    <img src={"/Chess.jpeg"} className="max-w-200"/>
                </div>
                <div>
                    <h1 className="text-white text-4xl font-bold mb-4">
                        Welcome to Online Chess!
                    </h1>
                    <p className="text-white text-1xl font-bold mb-4">
                        Play chess online with friends or challenge random opponents. 
                        Our platform offers a seamless and engaging experience for chess enthusiasts of all levels.
                    </p>
                    <a onClick={() => {
                        navigate("/game")
                    } } className="bg-blue-300 text-black px-4 py-2 rounded hover:bg-blue-400">
                        Start Playing
                    </a>
                </div>
            </div>
        </div>
    </div>
}

