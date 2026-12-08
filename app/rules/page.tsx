import Link from "next/link";

const About = () => {
    return (
        <main className="p-2">
            <div className="flex justify-between bg-gray-300 p-1">
                <h1 className="font-semibold text-[24px] p-2">How To Play</h1>
                <Link className="border p-1 mt-5 hover:bg-gray-200" href="/">Back to scoreboard</Link>
            </div>
            <p className="p-3">This game is meant to be played 2 players. Each player must shake their hands while saying "Mummy, Vampires, Ghosts!" And when "ghosts" is said, each player must change their hands into a vampire, mummy, or ghoul. Ghost beats vampire, vampire beats mummy, and mummy beats ghost! Whoever wins gains a point. </p>
            <div className="flex justify-evenly">
                <div className="border flex flex-col w-[168px]">
                    <img src="/ghoul-hand.png"></img>
                    <p className="flex justify-center font-semibold">Ghost</p>
                </div>
                <div className="border flex flex-col w-[168px]">
                    <img src="/vampire-hand.png"></img>
                    <p className="flex justify-center font-semibold">Vampire</p>
                </div>
                <div className="border flex flex-col w-[168px]">
                    <img src="/mummy-hand.png"></img>
                    <p className="flex justify-center font-semibold">Mummy</p>
                </div>
            </div>
        </main>
    )
}

export default About